import React from "react";

const WelcomeMsg = () => {

    const style={
        padding:"20px",
        borderRadius:"20px",
        backgroundColor:"Skyblue",
        color:"white",
        fontWeight:"bold", 
        textAlign:"center"
    }

    return <h1 style={style}>Welcome to React Learning!</h1>;
};

export default WelcomeMsg;