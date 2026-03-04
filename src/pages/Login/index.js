import { setCookie } from "../../helper/cookie";
import { login } from "../../Services/usersServices";
import {useNavigate} from "react-router-dom";
import {useDispatch} from "react-redux";
import { checkLogin } from "../../actions/login";

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target[0].value;
        const password = e.target[1].value;
        const respone = await login(email,password);
        if(respone.length > 0)
        {
            console.log(respone);
            setCookie("id", respone[0].id, 1);
            setCookie("fullName", respone[0].fullName, 1);
            setCookie("email", respone[0].email, 1);
            setCookie("token", respone[0].token, 1);
            dispatch(checkLogin(true));
            navigate("/");
        }else {
            alert("Sai Tk hoặc MK!");
        }
    }
    return (
        <>
         <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <div>
                <input type="email" placeholder="nhap email"/>
            </div>
            <div>
                <input type="password" placeholder="nhap mật khẩu"/>
            </div>
            <button type="submit">
                Login
            </button>
         </form>

        </>
    )
}
export default Login;