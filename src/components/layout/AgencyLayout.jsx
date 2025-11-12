import React from 'react'
import Footer from '../footer/Footer'
import { Outlet } from 'react-router-dom'
import { Header } from '../Jobseekerdashboard/Jobheader'

const AgencyLayout = () => {
  return (
    <>
        <Header />
            <Outlet />
        <Footer />
    </>
  )
}

export default AgencyLayout