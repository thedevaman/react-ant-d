import { DeleteOutlined, EditFilled, EditOutlined, LogoutOutlined, MoreOutlined, SettingOutlined } from '@ant-design/icons'
import { Button, Card, Drawer, Modal, Skeleton, Spin } from 'antd'
import React, { useState } from 'react'

const App = () => {

  const [open,setOpen] = useState(false)
  const [openDrawer,setOpenDrawer] = useState(false)


  const openModal = ()=>{

    setOpen(true)

  }

  const openDrawerForm = ()=>{

    setOpenDrawer(true)

  }
  
  return (
    <div className='bg-gray-200 min-h-screen py-12'>
      <div className='w-9/12 mx-auto p-12 bg-white rounded-xl'>
       <h1 className='text-4xl font-bold'>Ant Design Buttons</h1>
       <div className='flex items-center gap-8 mt-8'>
         <Button size='large' type='primary' className='!bg-rose-500' icon={<LogoutOutlined />} iconPlacement='end'>Register Now</Button>
       </div>

       <h1 className='text-4xl font-bold mt-8'>Ant Design Skeleton</h1>
       <div className='flex items-center gap-8 mt-8'>
       <Skeleton active />
       </div>

        <h1 className='text-4xl font-bold mt-8'>Ant Design Loder</h1>
       <div className='flex items-center gap-8 mt-8'>
       <Spin size="large" />
       </div>

        <h1 className='text-4xl font-bold mt-8'>Ant Design Modal</h1>
       <div className='flex items-center gap-8 mt-8'>
       <Button size='large' type='primary' danger onClick={openModal}>Show Modal</Button>
       </div>

        <h1 className='text-4xl font-bold mt-8'>Ant Design Drawer</h1>
       <div className='flex items-center gap-8 mt-8'>
       <Button size='large' type='primary' danger onClick={openDrawerForm}>Show Drawer</Button>
       </div>

       <h1 className='text-4xl font-bold mt-8'>Ant Design Card</h1>
       <div className='grid grid-cols-4 gap-8 mt-8'>
       {
        Array(20).fill(0).map((item,index)=>(

          <Card key={index} className='shadow-lg' title="Dashboard" extra={<MoreOutlined/>} 
          actions={[
          <EditOutlined key="edit" className='!text-green-500' />,
          <DeleteOutlined key="delete" className='!text-rose-500' />,
          <SettingOutlined key="setting" className='!text-amber-500' />

          ]}>
            <Card.Meta  title="Test" />
          </Card>

        ))
       }
       </div>
      </div>
      <Modal open={open} title="Register Now" onCancel={()=>setOpen(false)} onOk={()=>alert()}>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Porro asperiores distinctio, sed explicabo possimus voluptatum ullam dolorem praesentium dicta iusto optio earum corrupti voluptates laboriosam mollitia minima quae animi cumque.</p>
      </Modal>
      <Drawer placement='top' open={openDrawer} onClose={()=>setOpenDrawer(false)} title="Register Now"></Drawer>
    </div>
  )
}

export default App
