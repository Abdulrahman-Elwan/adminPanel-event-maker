
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

const SUPER_ADMIN_UIDS = new Set([
    "LEZL50X9HGPB9MtmD1b9vrptQkD3",
    "wzi6t0VRsCYh5fB1o10nhmfXd9C2",
]);

const AdminContext = createContext(null);

const DEFAULT_PERMISSIONS = {
    exhibitions: false,
    about: false,
    services: false,
    blog: false,
    sessions: false,
    setting: false,
    settingsAccount: false,
    settingsContact: false,
    settingsSocial: false,
    settingsProfile: false,
    settingsTheme: false,
    contacts: false,
    admins: false,
};

const SUPER_ADMIN_PERMISSIONS = Object.fromEntries(
    Object.keys(DEFAULT_PERMISSIONS).map(key => [key, true])
);

export function AdminProvider({ children }) {
    const [user, setUser] = useState(null);
    const [adminData, setAdminData] = useState(null);
    const [permissions, setPermissions] = useState(DEFAULT_PERMISSIONS);
    const [isSuperAdmin, setIsSuperAdmin] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // يمنع اعتماد نتيجة طلب قديم بعد تغيير المستخدم.
    const requestIdRef = useRef(0);

    useEffect(() => {
        let active = true;

        const unsubscribe = onAuthStateChanged(
            auth,
            async currentUser => {
                if (!active) return;

                const requestId = ++requestIdRef.current;

                setLoading(true);
                setError(null);
                setUser(currentUser);
                setAdminData(null);
                setPermissions(DEFAULT_PERMISSIONS);
                setIsSuperAdmin(false);

                // لا يوجد مستخدم مسجل الدخول.
                if (!currentUser) {
                    setLoading(false);
                    return;
                }

                // المدير الرئيسي.
                if (SUPER_ADMIN_UIDS.has(currentUser.uid)) {
                    setIsSuperAdmin(true);

                    setAdminData({
                        uid: currentUser.uid,
                        email: currentUser.email,
                        active: true,
                        isSuperAdmin: true,
                    });

                    setPermissions(SUPER_ADMIN_PERMISSIONS);
                    setLoading(false);
                    return;
                }

                try {
                    const adminRef = doc(db, "admins", currentUser.uid);
                    const adminSnapshot = await getDoc(adminRef);

                    // تجاهل أي نتيجة قديمة.
                    if (
                        !active ||
                        requestId !== requestIdRef.current
                    ) {
                        return;
                    }

                    if (!adminSnapshot.exists()) {
                        setError("ADMIN_NOT_FOUND");
                        return;
                    }

                    const data = adminSnapshot.data();

                    if (data.active !== true) {
                        setError("ADMIN_DISABLED");
                        return;
                    }

                    setAdminData({
                        uid: currentUser.uid,
                        email: currentUser.email,
                        ...data,
                    });

                    setPermissions({
                        ...DEFAULT_PERMISSIONS,
                        ...(data.permissions || {}),
                    });

                } catch (err) {
                    console.error("Error loading admin data:", err);

                    if (
                        active &&
                        requestId === requestIdRef.current
                    ) {
                        setError("PERMISSIONS_LOAD_FAILED");
                    }

                } finally {
                    if (
                        active &&
                        requestId === requestIdRef.current
                    ) {
                        setLoading(false);
                    }
                }
            }
        );

        return () => {
            active = false;
            requestIdRef.current++;
            unsubscribe();
        };
    }, []);

    const hasPermission = useCallback(
        permission => {
            if (isSuperAdmin) return true;

            return Boolean(permissions[permission]);
        },
        [isSuperAdmin, permissions]
    );

    const value = useMemo(
        () => ({
            user,
            adminData,
            permissions,
            isSuperAdmin,
            loading,
            error,
            hasPermission,
        }),
        [
            user,
            adminData,
            permissions,
            isSuperAdmin,
            loading,
            error,
            hasPermission,
        ]
    );

    return (
        <AdminContext.Provider value={value}>
            {children}
        </AdminContext.Provider>
    );
}

export function useAdmin() {
    const context = useContext(AdminContext);

    if (!context) {
        throw new Error(
            "useAdmin must be used within AdminProvider"
        );
    }

    return context;
}
