import React, { useEffect, useState } from 'react'
import './employee.css';

const EmployeeTable = () => {
    const [employee, setEmployee] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const rowperpage = 10;

    const fetchEmployee = async () => {
        try{
            const response = await fetch('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json');
            if(!response.ok) {
              throw new Error("failed to fetch data");
            }
            const data = await response.json();
            setEmployee(data);
        }
        catch(error) {
            alert("failed to fetch data");
            console.log("Error fetching data",error);
        }
    };

    useEffect(() => {
      fetchEmployee();
    }, []);

    const totalPage = Math.ceil(employee.length/rowperpage);
    const startIndex = (currentPage-1) * rowperpage;
    const endIndex = startIndex + rowperpage;
    const EmployeeDataPerPage = employee.slice(startIndex,endIndex);



  return (
    <div className="Container">
       <h1 className='title'>Employee Data Table</h1>
        <div className="table-container">
                <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {EmployeeDataPerPage.map(( item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <div className="pagination">
            <button onClick={() => setCurrentPage(currentPage-1)} disabled={currentPage === 1}>Previous</button> 
            <button className="page-button">
              {currentPage}
            </button>
            <button onClick={() => setCurrentPage(currentPage+1)} disabled={currentPage === totalPage}>Next</button>
        </div>
    </div>
  )
}

export default EmployeeTable

