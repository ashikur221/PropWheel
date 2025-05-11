import React from 'react'
import Title from "../common/Title";
import client from "../../assets/images/client.png";
const data = [
  {
    img: client,
    name: "Alicia Rohan",
    position: "Lead Security Administrator",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae hac morbi ultrices tincidunt quam nisl. Enim cursus non consectetur dui risus. Non consequat arcu mattis pretium et amet est sit.",
  },
  {
    img: client,
    name: "John Doe",
    position: "Marketing Director",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae hac morbi ultrices tincidunt quam nisl. Enim cursus non consectetur dui risus. Non consequat arcu mattis pretium et amet est sit.",
  },
  {
    img: client,
    name: "Emily Carter",
    position: "Product Manager",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae hac morbi ultrices tincidunt quam nisl. Enim cursus non consectetur dui risus. Non consequat arcu mattis pretium et amet est sit.",
  },
  {
    img: client,
    name: "James Lee",
    position: "UX Designer",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae hac morbi ultrices tincidunt quam nisl. Enim cursus non consectetur dui risus. Non consequat arcu mattis pretium et amet est sit.",
  },
  {
    img: client,
    name: "Sophia Wang",
    position: "Software Engineer",
    desc: "Lorem ipsum dolor sit amet consectetur. Vitae hac morbi ultrices tincidunt quam nisl. Enim cursus non consectetur dui risus. Non consequat arcu mattis pretium et amet est sit.",
  },
];

const MarqueeComponent = () => {
  return (
       <div className="flex gap-6  pl-6">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-[#F4F2F2] min-w-[300px] max-w-[527px] p-6 rounded-12 flex flex-col gap-6 h-full"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-full"
                />
                <div>
                  <Title level="title24">{item.name}</Title>
                  <Title className="text-Grey" level="title16">
                    {item.position}
                  </Title>
                </div>
              </div>
              <Title className="text-Grey" level="title14">
                {item.desc}
              </Title>
            </div>
          ))}
        </div>
  )
}

export default MarqueeComponent