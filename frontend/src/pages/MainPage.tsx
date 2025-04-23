import AboutUs from "../components/About";
import FAQComponent from "../components/FAQs";
import Footer from "../components/Footer";
import 'react-toastify/dist/ReactToastify.css';
interface MainPageProps{
    role:string;
}
function MainPage({role}:MainPageProps){
    return (
        <div className=" m-8 bg-[#FFFBF3] p-3 space-y-12">
            {/*About us */}
            <AboutUs/>
            {/*FAQ component */}
            <FAQComponent/>
            {/*Footer component */}
            <Footer role={role}/>
        </div>
    )
}
export default MainPage;