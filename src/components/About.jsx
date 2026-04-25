import React from 'react'

function About(){

const data = [ 
    {
        "color": "text-red-400",
        "title" : "box1",
        "desc":"this is box one",
        "img":"https://picsum.photos/id/237/200/300"
    },
    {
         "color": "text-purple-400",
        "title" : "box2",
        "desc":"this is box two",
        "img":"https://picsum.photos/id/238/200/300"
    },
    {
         "color": "text-yellow-400",
        "title" : "box3",
        "desc":"this is box three",
        "img":"https://picsum.photos/id/239/200/300"
    }
]

    return(
        <div>
            <div className='p-5 gap-5 flex justify-evenly items-center '>
               {data.map((item)=>(
                <div>
                    <h1 className={item.color}>{item.title}</h1>
                    <h3>{item.desc}</h3>
                    <img src={item.img} alt=''/>
                </div>
               ))}
            </div>
            
        </div>
    )
}

export default About