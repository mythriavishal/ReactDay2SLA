import Student from "./Student"
const StudentDetails=()=>{
    let arr=[1,2,3,4]
    const num=7
    let user={
        name:"vishal",
        age:"21",
        city:"chennai",
    }
    let prof="SDE"
    return(
        <div>
            <Student arr={arr} num={num} user={user} prof={prof} />
        </div>
    )
}

export default StudentDetails