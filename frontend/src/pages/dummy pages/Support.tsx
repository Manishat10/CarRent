import Header from "../../common/Header/Header"

const name=localStorage.getItem('name');
const email=localStorage.getItem('email');
function Support() {
    return (
        <div>
            <Header name={name} email={email}/>
        </div>
    )
}

export default Support