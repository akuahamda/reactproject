import { CiUser } from "react-icons/ci";
import { FiLock } from "react-icons/fi";

function Login() {
  return (
    <div>
      <div id="main">
        <h1 class="hearder">Login</h1>
        <form action="" id="formitem">
          <label className="labelbag">Username</label>
          <div className="formwrapper">
            <h1>
              <CiUser />
            </h1>
            <input type="text" placeholder="Type your username" />
          </div>
          <hr />
          <label className="labelbag">Password</label>
          <div className="formwrapper">
            <h1>
              <FiLock />
            </h1>
            <input type="password" placeholder="Type your password" />
          </div>
          <hr />
          <div className="linkwrapper">
            <a href="">Forget password?</a>
          </div>
        </form>
        <div className="submitbtn">
          <input type="submit" value="Login" className="btninput" />
        </div>
      </div>
    </div>
  );
}

export default Login;
