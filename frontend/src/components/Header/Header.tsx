import React,{useState} from "react";
import img from '../../assets/Logo.png';
import notification_img from '../../assets/notification.png';
import {NavLink, Link, useNavigate} from 'react-router';

interface HeaderProps{
    name:string;
    role_type:string;
    

}
interface LanguageOption{
    lang_code:string;
    lang_name:string;
}
const Header:React.FC<HeaderProps>=({
    name,
    role_type,
})=>{

    const [selectLanguage,setSelectLanguage]=useState<string>('EN');

    const languages:LanguageOption[]=[
        {lang_code:'EN', lang_name:'English'},
        {lang_code:'ES', lang_name: 'Spanish' },
        {lang_code:'FR', lang_name: 'French' },
        {lang_code:'DE', lang_name: 'German' },
        {lang_code:'ZH', lang_name: 'Chinese' },
    ];

    return(
        <div>
            <nav className="flex justify-between bg-amber-200">
                <div className="p-3">
                <img src={img} alt="Logo" /*style={{ width: "55px" }} *//>

                </div>
                <div className="p-3 menu">
                    <ul className="flex justify-center gap-2">
                        <li>Home</li>
                        <li>Cars</li>
                        <li>My Bookings</li>
                        <li>Clients</li>
                        <li>Dashboard</li>
                        </ul>
                </div>
                <div className="flex justify-end gap-2 p-3">
                    <div>Log in</div>
                    {/* <div>
                        <Link to='/login'>Log in</Link>
                    </div> */}
                    <div className="hello_user">
                        <p>Hello, {name} ({role_type})</p>
                    </div>
                    <div className="notification_bell">
                       <img src={notification_img} alt="notificatiobell" />
                    </div>
                    <div className="application_language">
    
                    </div>
                </div>
            </nav>
            
        </div>
    )
};

export default Header;