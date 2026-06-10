import React from 'react'

function Login(props) {
    const user = {
        username: "",
        email: "",
    }

    const setUserName = (e) => {
        user.username = e.target.value;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(user)
        props.handleLogin(user)

    }


    return (
        <section>
            <h2>Login section</h2>
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <label htmlFor="username">Username</label>
                    <input type="text" id="email" onChange={setUserName}></input>
                </fieldset>
            </form>
            <button onClick={handleClick}>Login</button>
        </section>
    )
}

export default Login