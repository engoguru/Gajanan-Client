import React from 'react'
import Footer from '../footer/Footer'
import { Outlet } from 'react-router-dom'
import { Header } from '../Jobseekerdashboard/Jobheader'

const DashboardLayout = () => {
  return (
    <>
        <Header />
            <Outlet />
        <Footer/>
    </>
  )
}

export default DashboardLayout