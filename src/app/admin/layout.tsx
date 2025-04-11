import Sidebar from '@/components/Admin/Sidebar'
import Topbar from '@/components/Admin/Topbar'


const layout = ({children}:{children:React.ReactNode}) => {
  return (
    <div className='flex min-h-screen bg-amber-100'>
        <Sidebar />
        <div className='flex flex-col flex-1'>
        <Topbar/>
        <main className='p-6'>{children}</main>
        </div>

    </div>
  )
}

export default layout