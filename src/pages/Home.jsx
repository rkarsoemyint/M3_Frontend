import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const [products, setProduct] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const getProduct = async () => {
            const res = await api.get('/api/product')
            console.log(res.data.data)
            setProduct(res.data.data)
        }
        getProduct()
    }, [])
    return (
        <div className='max-w-6xl p-6 mx-auto'>
            <div className="flex justify-center items-center mb-4">
                <h1 className='text-2xl font-bold text-gray-800'>Product List</h1>
            </div>
            <div className="mb-5 text-end">
                <button onClick={()=>navigate("/product-create")} className='px-2 py-2 text-white bg-orange-400 rounded-md'> + Add New</button>
            </div>
            <div className="overflow-x-auto bg-white shadow-md rounded-lg border border-gray-200">
                <table className='w-full text-sm text-left text-gray-600'>
                    <thead className='text-xs text-gray-700 bg-gray-100 border-b border-gray-200'>
                        <tr>
                            <th className='px-6 py-3'>ID</th>
                            <th className='px-6 py-3'>Name</th>
                            <th className='px-6 py-3'>Price</th>
                            <th className='px-6 py-3'>Qty</th>
                            <th className='px-6 py-3'>Create At</th>
                            <th className='px-6 py-3 text-center'>Action</th>

                        </tr>
                    </thead>
                    <tbody className=''>
                        {
                            products.map((product, index) => (
                                <tr>
                                    <td key={index} className='px-6 py-3'>{index + 1}</td>
                                    <td className='px-6 py-3'>{product.title}</td>
                                    <td className='px-6 py-3'>{product.price}</td>
                                    <td className='px-6 py-3'>{product.qty}</td>
                                    <td className='px-6 py-3'>{product.createdAt}</td>
                                    <td className='px-6 py-4 text-center space-x-2 whitespace-nowrap'>
                                        <button className='bg-green-400 text-white px-3 py-3 rounded-md'>Update</button>
                                        <button className='bg-red-400 text-white px-3 py-3 rounded-md'>Delete</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Home
