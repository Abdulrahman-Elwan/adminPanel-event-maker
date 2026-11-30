// src\Layout.jsx
import SideBar from './components/SideBar.jsx'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <>
            <div className="flex min-h-screen bg-slate-50">
                <SideBar />

                <main className="flex-1 overflow-hidden">
                    <Outlet />
                </main>
            </div>
        </>
    )
}
