
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
    writeBatch,
} from "firebase/firestore";

import { auth, db } from "../../firebase/firebase";

import getContactSubmissions from "../../Data/Get/Contacts/getContactSubmissions";
import getExhibitionRegistrations from "../../Data/Get/Contacts/getExhibitionRegistrations";
import getExhibitions from "../../Data/Get/getExhibitions";

const ContactsContext = createContext(null);

const DEFAULT_MANAGEMENT_STATUS = "new";

const ALLOWED_MANAGEMENT_STATUSES = [
    "new",
    "in_progress",
    "contacted",
    "completed",
    "archived",
];

function getDateValue(value) {
    if (!value) return 0;

    if (typeof value?.toDate === "function") {
        return value.toDate().getTime();
    }

    const date = new Date(value).getTime();

    return Number.isNaN(date) ? 0 : date;
}

// =========================================
// تحديد Collection حسب نوع الاتصال
// =========================================

function getCollectionName(contact) {
    if (contact?.contactType === "registration") {
        return "exhibition_registrations";
    }

    if (contact?.contactType === "general") {
        return "contact_submissions";
    }

    throw new Error("نوع الاتصال غير صالح.");
}

// =========================================
// التحقق من صلاحية السجل للحذف أو التعديل
// =========================================

function validateContact(contact) {
    if (!contact?.id || typeof contact.id !== "string") {
        throw new Error("معرف الاتصال غير صالح.");
    }

    getCollectionName(contact);
}

function validateStatus(status) {
    if (!ALLOWED_MANAGEMENT_STATUSES.includes(status)) {
        throw new Error("حالة المتابعة المحددة غير صالحة.");
    }
}

// =========================================
// توحيد شكل بيانات الاتصالات
// =========================================

function normalizeContact(item) {
    const isRegistration = item.contactType === "registration";
    const data = isRegistration ? item.data || {} : item;

    return {
        ...item,

        name: data.name || "",
        email: data.email || "",
        phone: data.phone || "",
        message: data.message || data.inquiries || "",

        contactType: isRegistration ? "registration" : "general",

        registrationType: isRegistration
            ? item.registrationType || data.registrationType || ""
            : null,

        exhibitionId: item.exhibition?.id || "",

        exhibitionTitle:
            item.exhibition?.title?.ar ||
            item.exhibition?.title?.en ||
            "",

        managementStatus:
            item.managementStatus || DEFAULT_MANAGEMENT_STATUS,

        submittedAt: item.createdAt || null,
        submittedAtValue: getDateValue(item.createdAt),
    };
}

export function ContactsProvider({ children }) {
    const [contacts, setContacts] = useState([]);
    const [exhibitions, setExhibitions] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // =========================================
    // جلب البيانات
    // =========================================

    const refreshContacts = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const [
                generalContacts,
                exhibitionRegistrations,
                exhibitionsData,
            ] = await Promise.all([
                getContactSubmissions(),
                getExhibitionRegistrations(),
                getExhibitions(),
            ]);

            const normalizedContacts = [
                ...(generalContacts || []),
                ...(exhibitionRegistrations || []),
            ]
                .map(normalizeContact)
                .sort(
                    (a, b) =>
                        b.submittedAtValue - a.submittedAtValue
                );

            setContacts(normalizedContacts);
            setExhibitions(exhibitionsData || []);
        } catch (err) {
            console.error("Error loading contacts:", err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshContacts().catch(() => {});
    }, [refreshContacts]);

    // =========================================
    // تحديث القائمة محليًا بعد تغيير الحالة
    // =========================================

    const updateLocalContacts = useCallback((updatedContacts, status) => {
        const updatedAt = new Date();
        const updatedBy = auth.currentUser?.uid || "";

        const updatedIds = new Set(
            updatedContacts.map(
                (contact) =>
                    `${contact.contactType}-${contact.id}`
            )
        );

        setContacts((currentContacts) =>
            currentContacts.map((contact) => {
                const key = `${contact.contactType}-${contact.id}`;

                if (!updatedIds.has(key)) {
                    return contact;
                }

                return {
                    ...contact,
                    managementStatus: status,
                    managementUpdatedAt: updatedAt,
                    managementUpdatedBy: updatedBy,
                };
            })
        );
    }, []);

    // =========================================
    // تحديث القائمة محليًا بعد الحذف
    // =========================================

    const removeLocalContacts = useCallback((deletedContacts) => {
        const deletedIds = new Set(
            deletedContacts.map(
                (contact) =>
                    `${contact.contactType}-${contact.id}`
            )
        );

        setContacts((currentContacts) =>
            currentContacts.filter((contact) => {
                const key = `${contact.contactType}-${contact.id}`;

                return !deletedIds.has(key);
            })
        );
    }, []);

    // =========================================
    // تغيير حالة سجل واحد
    // =========================================

    const updateContactStatus = useCallback(
        async (contact, status) => {
            validateStatus(status);
            validateContact(contact);

            if (!auth.currentUser) {
                throw new Error("يجب تسجيل الدخول أولًا.");
            }

            const collectionName = getCollectionName(contact);

            const contactRef = doc(
                db,
                collectionName,
                contact.id
            );

            await updateDoc(contactRef, {
                managementStatus: status,
                managementUpdatedAt: serverTimestamp(),
                managementUpdatedBy: auth.currentUser.uid,
            });

            updateLocalContacts([contact], status);

            return true;
        },
        [updateLocalContacts]
    );

    // =========================================
    // تغيير حالة مجموعة سجلات
    // =========================================

    const updateMultipleContactsStatus = useCallback(
        async (selectedContacts, status) => {
            validateStatus(status);

            if (!auth.currentUser) {
                throw new Error("يجب تسجيل الدخول أولًا.");
            }

            if (!Array.isArray(selectedContacts) || !selectedContacts.length) {
                throw new Error("لم يتم تحديد أي سجلات.");
            }

            const uniqueContacts = Array.from(
                new Map(
                    selectedContacts.map((contact) => {
                        validateContact(contact);

                        return [
                            `${contact.contactType}-${contact.id}`,
                            contact,
                        ];
                    })
                ).values()
            );

            if (uniqueContacts.length > 500) {
                throw new Error(
                    "لا يمكن تحديث أكثر من 500 سجل في العملية الواحدة."
                );
            }

            const batch = writeBatch(db);

            uniqueContacts.forEach((contact) => {
                const collectionName = getCollectionName(contact);

                const contactRef = doc(
                    db,
                    collectionName,
                    contact.id
                );

                batch.update(contactRef, {
                    managementStatus: status,
                    managementUpdatedAt: serverTimestamp(),
                    managementUpdatedBy: auth.currentUser.uid,
                });
            });

            await batch.commit();

            updateLocalContacts(uniqueContacts, status);

            return uniqueContacts.length;
        },
        [updateLocalContacts]
    );

    // =========================================
    // حذف اتصال واحد أو حجز واحد نهائيًا
    // =========================================

    const deleteContact = useCallback(
        async (contact) => {
            if (!auth.currentUser) {
                throw new Error("يجب تسجيل الدخول أولًا.");
            }

            validateContact(contact);

            const collectionName = getCollectionName(contact);

            const contactRef = doc(
                db,
                collectionName,
                contact.id
            );

            await deleteDoc(contactRef);

            // تحديث الواجهة بعد نجاح الحذف من Firestore
            removeLocalContacts([contact]);

            return true;
        },
        [removeLocalContacts]
    );

    // =========================================
    // حذف مجموعة اتصالات أو حجوزات نهائيًا
    // =========================================

    const deleteMultipleContacts = useCallback(
        async (selectedContacts) => {
            if (!auth.currentUser) {
                throw new Error("يجب تسجيل الدخول أولًا.");
            }

            if (!Array.isArray(selectedContacts) || !selectedContacts.length) {
                throw new Error("لم يتم تحديد أي سجلات للحذف.");
            }

            // التحقق من جميع السجلات قبل بدء الحذف
            selectedContacts.forEach(validateContact);

            // منع تكرار السجلات
            const uniqueContacts = Array.from(
                new Map(
                    selectedContacts.map((contact) => [
                        `${contact.contactType}-${contact.id}`,
                        contact,
                    ])
                ).values()
            );

            if (uniqueContacts.length > 500) {
                throw new Error(
                    "لا يمكن حذف أكثر من 500 سجل في العملية الواحدة."
                );
            }

            const batch = writeBatch(db);

            uniqueContacts.forEach((contact) => {
                const collectionName = getCollectionName(contact);

                const contactRef = doc(
                    db,
                    collectionName,
                    contact.id
                );

                batch.delete(contactRef);
            });

            // تنفيذ جميع عمليات الحذف
            await batch.commit();

            // تحديث الواجهة بعد نجاح العملية بالكامل
            removeLocalContacts(uniqueContacts);

            return uniqueContacts.length;
        },
        [removeLocalContacts]
    );

    // =========================================
    // إحصائيات أنواع الاتصالات
    // =========================================

    const statistics = useMemo(() => {
        const general = contacts.filter(
            (item) => item.contactType === "general"
        );

        const registrations = contacts.filter(
            (item) => item.contactType === "registration"
        );

        return {
            total: contacts.length,
            general: general.length,

            visitors: registrations.filter(
                (item) => item.registrationType === "visitor"
            ).length,

            exhibitors: registrations.filter(
                (item) => item.registrationType === "exhibitor"
            ).length,
        };
    }, [contacts]);

    // =========================================
    // إحصائيات حالات المتابعة
    // =========================================

    const managementStatistics = useMemo(() => {
        const result = {
            new: 0,
            in_progress: 0,
            contacted: 0,
            completed: 0,
            archived: 0,
        };

        contacts.forEach((contact) => {
            const status = contact.managementStatus;

            if (Object.prototype.hasOwnProperty.call(result, status)) {
                result[status] += 1;
            }
        });

        return result;
    }, [contacts]);

    // =========================================
    // Context Value
    // =========================================

    const value = {
        contacts,
        exhibitions,

        statistics,
        managementStatistics,

        loading,
        error,

        refreshContacts,

        updateContactStatus,
        updateMultipleContactsStatus,

        deleteContact,
        deleteMultipleContacts,
    };

    return (
        <ContactsContext.Provider value={value}>
            {children}
        </ContactsContext.Provider>
    );
}

export function useContacts() {
    const context = useContext(ContactsContext);

    if (!context) {
        throw new Error(
            "useContacts must be used within ContactsProvider"
        );
    }

    return context;
}
