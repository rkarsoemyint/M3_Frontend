import React from 'react'

const ProductCreate = () => {
    return (
        <div className='max-w-xl mx-auto p-6'>
            <div className="flex justify-center items-center mb-4">
                <h1 className='text-2xl font-bold text-gray-800'>Product Create</h1>
            </div>
            <form className='bg-gray-100 border border-gray-300 rounded-lg p-6 space-y-4'>
                <div className="">
                    <label className='text-sm font-medium text-gray-700 mb-1'>
                        Title
                    </label>
                    <input
                        type="text"
                        name="title"
                        className="w-full outline-none px-3 py-2 bg-gray-50 border border-gray-300 rounded text-gray-900"
                    />
                </div>
                <div className="">
                    <label className='text-sm font-medium text-gray-700 mb-1'>
                        Price
                    </label>
                    <input
                        type="number"
                        name="price"
                        className="w-full outline-none px-3 py-2 bg-gray-50 border border-gray-300 rounded text-gray-900"
                    />
                </div>
                <div className="">
                    <label className='text-sm font-medium text-gray-700 mb-1'>
                        Qty
                    </label>
                    <input
                        type="number"
                        name="qty"
                        className="w-full outline-none px-3 py-2 bg-gray-50 border border-gray-300 rounded text-gray-900"
                    />
                </div>
                <div className="">
                    <button className='w-full bg-gray-800 rounded-md text-white px-2 py-2' type='submit'>Create Now</button>
                </div>
            </form>
        </div>
    )
}

export default ProductCreate