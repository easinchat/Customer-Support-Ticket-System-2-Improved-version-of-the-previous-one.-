import React, { use } from "react";
import CustomerTicket from "../CustomerTicket/CustomerTicket";
import Task from "../Task/Task";
import Resolve from "../Resolve/Resolve";

const CustomersTickets = ({
  customerData,
  countHandler,
  progress,
  solveHandler,
  solve,
}) => {
  const getData = use(customerData);
  // console.log(getData[0]);
  return (
    <div className="max-w-300 mx-auto mt-20 ">
      <h1 className="text-2xl font-bold mb-4">Customer Tickets</h1>
      <div className="flex  justify-between ">
        <div className="grid md:grid-cols-2  gap-10 ">
          {getData.map((data) => (
            <CustomerTicket
              key={data.id}
              countHandler={countHandler}
              data={data}
              solve={solve}
            ></CustomerTicket>
          ))}
        </div>

        <div>
          <Task progress={progress} solveHandler={solveHandler}></Task>
          <Resolve solve={solve}></Resolve>
        </div>
      </div>
    </div>
  );
};

export default CustomersTickets;
