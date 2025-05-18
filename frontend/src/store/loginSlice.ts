// // src/pages/Login.tsx or similar
// import { useDispatch } from "react-redux";
// import { loginSuccess } from "../store/User/userSlice"; // Adjust path
// import axios from "axios";



// const handleLogin = async (email: string, password: string) => {
//     const dispatch = useDispatch();
//     try {
//         const res = await axios.post("https://your-api.com/auth/sign-in", {
//             email,
//             password,
//         });


//         dispatch(
//             loginSuccess({
//                 user: {
//                     idToken: res.data.user.idToken,
//                     role: res.data.user.role,
//                     userId: res.data.user.userId,
//                     userImageUrl: res.data.user.userImageUrl,
//                     username: res.data.user.username,
//                 },
//                 isAuth: true,
//             })
//         );


//         // Redirect or show success UI
//     } catch (err) {
//         console.error("Login failed", err);
//         // Show error message to user
//     }
// };
