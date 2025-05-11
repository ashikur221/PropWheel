import React from 'react'
import Title from '../common/Title'
import CreateAcc from '../common/Icons/CreateAcc'
import { icons } from 'lucide-react'
import Message from '../common/Icons/Message'
import Verify from '../common/Icons/Verify'

const data=[
    {   icons:  <CreateAcc/>,
        title:'Create an account',
        description:'Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.'
    },
    {   icons:  <Message/>,
        title:'Post or browse ads',
        description:'Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.'
    },
    {   icons:  <Verify/>,
        title:'Connect and deal directly',
        description:'Lorem ipsum dolor sit amet consectetur. Euismod integer dignissim mollis diam nisl sed. Tellus volutpat tortor arcu nisl.'
    }
]
const HowWorks = () => {
  return (
    <div className='section-padding-x flex gap-20 w-full'>
        <div className='w-[40%]'>
<Title className='' level='title48'>How it works</Title>
<Title className='text-Grey mt-6' level='title16'>Buying or selling a trailer has never been easier. Our platform is built to make the process simple, fast, and hassle-free. Just follow a few easy steps to get started and you're on your way.</Title>
        </div>
        <div className='w-[60%] grid grid-cols-1 md:grid-cols-2 gap-10'>
        {
            data.map((item,index)=>(
                <div key={index} className='flex gap-5'>
                    <p>
                {item.icons}

                    </p>
                <div className='border-l pl-3 flex flex-col gap-6 border-Grey'>
                <Title level={'title24'}>
                    <span>{index+1}. </span>
                    {item.title}</Title>
                <Title className='text-Grey' level={'title16'}>{item.description}</Title>
                </div>
                </div>
            ))
        }
  

        </div>
    </div>
  )
}

export default HowWorks