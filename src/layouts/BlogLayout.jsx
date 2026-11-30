import { Outlet } from 'react-router-dom'
import { AllBlogProvider } from '../context/Blog/allBlogContext'

export default function BlogLayout() {
    return (
        <div>
            <AllBlogProvider>
                <Outlet />
            </AllBlogProvider>
        </div>
    )
}
