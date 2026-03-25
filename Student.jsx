const Student = ({arr,num,user,prof})=>{
    return(

        <div className="">
            <p>{arr}</p>
            <p>{num}</p>
            <p>{user.name}</p>
            <p>{user.age}</p>
            <p>{user.city}</p>
            <p>{prof}</p>

        </div>

    )
}
export default Student