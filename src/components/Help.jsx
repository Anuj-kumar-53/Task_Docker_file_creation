import React,{useState} from 'react'

function Help() {
const data = [
    {
        "id":1,
        "heading":"what is docker",
        "desc":"docker is used for containarization"
    },
    {
        "id":2,
        "heading":"what is Devops",
        "desc":"It is used for automating CI/CD"
    },
    {
        "id":3,
        "heading":"what is CI/CD",
        "desc":"Continues Intergration and continue delievery"
    },
    {
        "id":4,
        "heading":"what is Yaml",
        "desc":"this is used for write the .yml file"
    }
]

const [show,setshow] = useState(null)

    return (
    <div>
        <div className='flex flex-col justify-center items-center gap-y-2'>

                {data.map((item)=>( 
                    <div key={item.id} className='py-4 px-7 border border-gray-400'>
                        <h1 
                        onClick={()=>{setshow (show=== item.id ? null : item.id)}}
                        className='cursor-pointer'>{item.heading}</h1>
                        {show === item.id && 
                        <p  className='text-green-300'>{item.desc}</p>
                        }
                    </div>
                ))}
        </div>

    </div>
  )
}

export default Help