import React, { useState } from 'react'
import Title from '../components/Title'
import { assets, userBookingsDummyData } from '../assets/assets'

const MyBookings = () => {
    const [bookings, setBookings] = useState(userBookingsDummyData)

    return (
        <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
            <Title
                title='My Bookings'
                subTitle='Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks'
                align='left'
            />

            <div className='max-w-6xl mt-8 w-full text-gray-800'>

                
                <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
                    <div>Hotels</div>
                    <div>Date & Timings</div>
                    <div>Payment</div>
                </div>

                
                {bookings.map((booking) => (
                    <div
                        key={booking._id}
                        className='grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t items-center'
                    >
                        {/* Column 1 — Hotel Details */}
                        <div className='flex gap-4'>
                            <img
                                src={booking.room.images[0]}
                                alt='hotel-img'
                                className='w-28 h-24 md:w-44 md:h-32 rounded shadow object-cover'
                            />
                            <div className='flex flex-col gap-1.5'>
                                <p className='font-playfair text-2xl'>
                                    {booking.hotel.name}{' '}
                                    <span className='font-inter text-sm'>({booking.room.roomType})</span>
                                </p>
                                <div className='flex items-center gap-1 text-sm text-gray-500'>
                                    <img src={assets.locationIcon} alt='location-icon' />
                                    <span>{booking.hotel.address}</span>
                                </div>
                                <div className='flex items-center gap-1 text-sm text-gray-500'>
                                    <img src={assets.guestsIcon} alt='guests-icon' />
                                    <span>Guests: {booking.guests}</span>
                                </div>
                                <p className='text-base font-medium'>Total: ${booking.totalPrice}</p>
                            </div>
                        </div>

                        {/* Column 2 — Date & Timings */}
                        <div className='flex flex-row md:flex-col gap-4 mt-4 md:mt-0'>
                            <div>
                                <p className='font-medium'>Check-In</p>
                                <p className='text-gray-500 text-sm'>
                                    {new Date(booking.checkInDate).toDateString()}
                                </p>
                            </div>
                            <div>
                                <p className='font-medium'>Check-Out</p>
                                <p className='text-gray-500 text-sm'>
                                    {new Date(booking.checkOutDate).toDateString()}
                                </p>
                            </div>
                        </div>

                        {/* Column 3 — Payment Status */}
                        <div className='flex flex-col gap-2 mt-4 md:mt-0'>
                            <div className={`text-sm font-medium px-3 py-1 rounded-full w-fit
                                ${booking.isPaid
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-red-100 text-red-600'
                                }`}>
                                {booking.isPaid ? 'Paid' : 'Unpaid'}
                            </div>
                            {!booking.isPaid && (
                                <button className='mt-1 px-4 py-1.5 bg-black text-white text-sm rounded hover:bg-gray-800 transition w-fit'>
                                    Pay Now
                                </button>
                            )}
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyBookings