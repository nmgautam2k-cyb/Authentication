let logForm=document.getElementById("logForm");
let msg=document.getElementById("msg");

logForm.addEventListener("submit",async (event)=>{
    event.preventDefault();
    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("pass").value;

    try{
        const res=await fetch("http://localhost:5000/api/auth/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                email,
                password
            })
        });
        const data= await res.json();            //converts res body into JavaScript Object

        if(!res.ok){
            msg.textContent=data.message || "Login failed";
            msg.style.color="red";
            return
        }
        localStorage.setItem("token",data.token);
        localStorage.setItem("user",JSON.stringify(data.user));

        msg.textContent="Login successful";
        msg.style.color="green";

        if(data.user.role ==="admin"){
            window.location.href="admin/dashboard.html";
        }
        else if(data.user.role ==="customer"){
            window.location.href="customer/dashboard.html";
        }
        else{
            msg.textContent="invalid user";
        }
    }
    catch(error){
        msg.textContent=error.message;
        msg.style.color="red";
        console.log("login error",error);
    }
})