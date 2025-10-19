import React from "react";
import Marquee from "react-fast-marquee";

const Latest = () => {
  return (
    <div className="flex space-x-5 mt-3 items-center bg-base-200 p-3">
      <p className="bg-secondary rounded-sm px-3  py-1 text-white">Latest</p>
      <Marquee className="flex">
        <p className="py-1 font-bold">
          Match Highlights: Germany vs Spain — as it happened ! Match
          Highlights: Germany vs Spain as...
        </p>
        <p className="py-1 font-bold ml-5">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum
          eligendi quaerat cum illo, quos et at quibusdam maiores quam
          repudiandae, officia facere quia reiciendis explicabo exercitationem
          sunt sapiente aspernatur esse?
        </p>
      </Marquee>
    </div>
  );
};

export default Latest;
