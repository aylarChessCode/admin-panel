import React from 'react'

const Dashboard = () => {
    const cards = [
        {label:"Jemi harytlar", value: 24},
        {label:"Jemi sargytlar", value: 156},
        {label:"Jemi girdeji", value: "12,450 man"},
        {label:"Ulanyjylar", value: 89}

    ]
  return (
    // <div className='bg-yellow-500'>
    <div className="p-4">
        <h1 className='text-2xl font-bold mb-10 px-2'>Dashboard</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card)=>(
            <div key={card.label} className="bg-white rounded-xl shadow p-6">
            

                <p className='text-gray-500 text-sm'>{card.label}</p>
                <p className="text-3xl font-bold text-gray-800">{card.value}</p>

            </div>
        )

        )}
        </div>
    </div>
  )
}

export default Dashboard 