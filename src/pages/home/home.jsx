import React from 'react'
import { NavLink, useLoaderData, useRouteLoaderData } from 'react-router'

const Home = () => {
    const { CurrentUser } = useRouteLoaderData('root-user')
    const data = useLoaderData()

    return (
        <div>
            <h1>WELCOME,{CurrentUser.name}</h1>

            {JSON.stringify(data)}

            <NavLink to="/about">GO TO ABOUT PAGE</NavLink>
        </div>
    )
}

export default Home