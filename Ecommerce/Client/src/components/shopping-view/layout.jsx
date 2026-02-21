import React from 'react'
import { Outlet } from 'react-router-dom'
import ShoppingHeader from './header'

const ShoppinLayout = () => {
  return (
    <div className = "flex flex-col overflow-hidden bg-white">
        <ShoppingHeader/>
        <main className = "flex flex-col w-full">
            <Outlet/>
        </main>
    </div>
  )
}

export default ShoppinLayout