import React from 'react'
import logoImage from '../../../public/logo-tap.webp';
import { FileInput, HelperText, Label } from "flowbite-react";
import { Button, Checkbox, TextInput } from "flowbite-react";
import { useForm } from 'react-hook-form';
import z, { object } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
export default function General() {
    const scheme = z.object({
        logo: z
            .any()
            .refine((files) => files?.length > 0, 'يجب اختيار صورة')
            .refine(
                (files) => files?.[0]?.size <= 10 * 1024 * 1024,
                'حجم الصورة يجب ألا يزيد عن 10MB'
            )
            .refine(
                (files) =>
                    ['image/png', 'image/jpeg', 'image/webp'].includes(files?.[0]?.type),
                'يجب رفع صورة فقط'
            ),
        siteName: z.object({
            ar: z.string().min(3, 'يجب الا يقل اسم الشركه عن 3 حروف').max(20, 'يجب الا يزيد اسم الشركه عن 20 حرف'),
            en: z.string().min(3, 'The company name must be at least 3 characters long.').max(20, 'The company name must not exceed 20 characters.'),
        }),
        siteDescription: z.object({
            ar: z.string().min(10, 'يجب الا يقل الوصف عن 10 حروف'),
            en: z.string().min(10, 'The description must be at least 10 characters long.'),
        }),
        address: object({
            ar: z.string().min(5, 'يجب الا يقل العنوان عن 5 حروف'),
            en: z.string().min(5, 'The address must be at least 5 characters long.'),
        }),
        email: z.email(),
        phone: z
            .string()
            .regex(/^\d{8,15}$/, 'يجب أن يكون الرقم من 8 إلى 15 رقم'),

        whatsApp: z
            .string()
            .regex(/^\d{8,15}$/, 'يجب أن يكون الرقم من 8 إلى 15 رقم'),
        mapUrl: z.url('يجب ان يكون عنوان url'),
    })
    const generalForm = useForm({
        defaultValues: {
            logo: '',
            siteName: {
                ar: '',
                en: ''
            },
            siteDescription: {
                ar: '',
                en: ''
            },
            address: {
                ar: '',
                en: ''
            },
            email: '',
            phone: '',
            whatsApp: '',
            mapUrl: ''
        },
        resolver: zodResolver(scheme),
    });

    const { register, handleSubmit, formState } = generalForm;

    function handleSubmitForm(data) {
        console.log(data)
    }

    return (
        <div className='bg-slate-900 min-h-screen p-7'>
            <div className="cardDataInfo p-5 bg-slate-800 rounded-2xl text-white">
                <div className='w-full flex flex-col md:flex-row items-center'>
                    <div className="brand md:w-1/4">
                        <img src={logoImage} className='w-full md:w-3/4 mx-auto rounded-2xl' alt="brand logo" />
                    </div>
                    <div className="info p-3 md:p-0 md:w-[60%] flex flex-col md:flex-row gap-5">
                        <div className=''>
                            <h1 className='mb-2.5 text-2xl'><b className='text-cyan-300'>Site Name:</b> name</h1>
                            <p><b className='text-cyan-300 text-[18px]'>Site Description:</b> description Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius officia asperiores ex aperiam earum sed consequuntur architecto et ratione, suscipit eos vel at assumenda, hic quaerat quia beatae iure temporibus. </p>
                        </div>
                        <hr className='md:hidden' />
                        <ul>
                            <li className='flex items-center gap-3.5'>
                                <b className='text-cyan-300 text-[18px]'>Email:</b> ex@gmail.com
                            </li>
                            <li className='flex items-center gap-3.5'>
                                <b className='text-cyan-300 text-[18px]'>Phone:</b> 000000000000
                            </li>
                            <li className='flex items-center gap-3.5'>
                                <b className='text-cyan-300 text-[18px]'>WhatsApp:</b> 00000000000
                            </li>
                            <li className='flex items-center gap-3.5'>
                                <b className='text-cyan-300 text-[18px]'>Address:</b> ex
                            </li>
                            <li className='flex items-center gap-3.5'>
                                <b className='text-cyan-300 text-[18px]'>map URL:</b> www.ex.ex
                            </li>
                        </ul>
                    </div>
                </div>
                <hr className='my-5' />
                <div className="w-full">
                    <Button className='w-full md:w-55 md:ms-auto bg-green-600 text-xl cursor-pointer hover:bg-green-800 focus:ring-0 transition-all duration-500 ease-in-out'>
                        تحديث المعلومات
                    </Button>
                </div>
            </div>
            <div className="form mt-5 p-5 bg-slate-800 rounded-2xl text-white">
                <h2 className='text-center text-3xl font-bold text-sky-300 mb-4'>
                    اضافة / تعديل المعلومات العامة للموقع
                </h2>
                <div className="form border mt-7 p-3 rounded-xl">
                    <form className="flex flex-col gap-7  md:w-full" onSubmit={handleSubmit(handleSubmitForm)}>
                        <div className="w-full">
                            <Label className="mb-2 block text-[18px] font-semibold text-sky-300 text-right" htmlFor="logo">
                                تحميل اللوجو
                            </Label>
                            <FileInput {...register('logo')} id="logo" dir='rtl' required />
                            {formState.errors.logo && <p className='text-red-400 text-[17px] my-2'>{formState.errors.logo.message}</p>}
                        </div>
                        <div className='flex md:flex-row flex-col items-center gap-2.5'>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="siteName_en" className='text-sky-300 text-[18px] font-semibold'>Site Name</Label>
                                </div>
                                <TextInput id="siteName_en" {...register('siteName.en')} type="text" placeholder="Site Name" />
                                {formState.errors.siteName?.en && <p className='text-red-400 text-[17px] my-2'>{formState.errors.siteName?.en.message}</p>}
                            </div>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="siteName_ar" className='text-sky-300 text-[18px] font-semibold block text-right'>اسم الشركة</Label>
                                </div>
                                <TextInput id="siteName_ar" {...register('siteName.ar')} type="text" placeholder="اسم الشركة عربي" dir='rtl' />
                                {formState.errors.siteName?.ar && <p className='text-red-400 text-[17px] my-2'>{formState.errors.siteName?.ar.message}</p>}
                            </div>
                        </div>
                        <div className='flex md:flex-row flex-col items-center gap-2.5'>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="siteDesc_en" className='text-sky-300 text-[18px] font-semibold'>Site Description</Label>
                                </div>
                                <TextInput id="siteDesc_en" {...register('siteDescription.en')} type="text" placeholder="Site Description" />
                                {formState.errors.siteDescription?.en && <p className='text-red-400 text-[17px] my-2'>{formState.errors.siteDescription?.en.message}</p>}
                            </div>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="siteDesc_ar" className='text-sky-300 text-[18px] font-semibold block text-right'>وصف الشركة</Label>
                                </div>
                                <TextInput id="siteDesc_ar" {...register('siteDescription.ar')} type="text" placeholder="وصف عن الشركه" dir='rtl' />
                                {formState.errors.siteDescription?.ar && <p className='text-red-400 text-[17px] my-2'>{formState.errors.siteDescription?.ar.message}</p>}
                            </div>
                        </div>
                        <div className='flex md:flex-row flex-col items-center gap-2.5'>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="address_en" className='text-sky-300 text-[18px] font-semibold'>Address</Label>
                                </div>
                                <TextInput id="address_en" {...register('address.en')} type="text" placeholder="Address" />
                                {formState.errors.address?.en && <p className='text-red-400 text-[17px] my-2'>{formState.errors.address?.en.message}</p>}
                            </div>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="address_ar" className='text-sky-300 text-[18px] font-semibold block text-right'>عنوان الشركة</Label>
                                </div>
                                <TextInput id="address_ar" {...register('address.ar')} type="text" placeholder="عنوان الشركه" dir='rtl' />
                                {formState.errors.address?.ar && <p className='text-red-400 text-[17px] my-2'>{formState.errors.address?.ar.message}</p>}
                            </div>
                        </div>
                        <div className='flex md:flex-row flex-col items-center gap-2.5'>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="email" className='text-sky-300 text-[18px] font-semibold block text-right'>الإيميل الرسمي</Label>
                                </div>
                                <TextInput id="email" {...register('email')} type="email" placeholder="ايميل الشركة الرسمي" dir='rtl' />
                                {formState.errors.email && <p className='text-red-400 text-[17px] my-2'>{formState.errors.email.message}</p>}
                            </div>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="phone" className='text-sky-300 text-[18px] font-semibold block text-right'>رقم الشركة</Label>
                                </div>
                                <TextInput id="phone" {...register('phone')} type="text" placeholder="رقم الشركة الرسمي" dir='rtl' />
                                {formState.errors.phone && <p className='text-red-400 text-[17px] my-2'>{formState.errors.phone.message}</p>}
                            </div>
                            <div className='w-full'>
                                <div className="mb-2 block">
                                    <Label htmlFor="whatsApp" className='text-sky-300 text-[18px] font-semibold block text-right'>رقم واتساب</Label>
                                </div>
                                <TextInput id="whatsApp" {...register('whatsApp')} type="text" placeholder="رقم واتساب" dir='rtl' />
                                {formState.errors.whatsApp && <p className='text-red-400 text-[17px] my-2'>{formState.errors.whatsApp.message}</p>}
                            </div>
                        </div>
                        <div className="w-full">
                            <Label className="mb-2 block text-[18px] font-semibold text-sky-300 text-right" htmlFor="map_url">
                                عنوان الشركه علي خرائط جوجل
                            </Label>
                            <TextInput id="map_url" {...register('mapUrl')} type="text" placeholder="عنوان الشركه علي خرائط جوجل" dir='rtl' />
                            {formState.errors.mapUrl && <p className='text-red-400 text-[17px] my-2'>{formState.errors.mapUrl.message}</p>}
                        </div>
                        <Button type="submit" className='text-xl bg-sky-600 hover:bg-sky-800 cursor-pointer focus:ring-0 transition-all duration-500 ease-in-out'>حفظ</Button>
                    </form>
                </div>
            </div>
        </div>
    )
}
