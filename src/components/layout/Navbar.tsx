import TopBar from './navBar/Topbar';
import DesktopHeader from './navBar/DesktopHeader';
import NavMenu from './navBar/NavMenu';
import MobileNav from './navBar/MobileNav';

const Navbar = () => {
    return (
        <div>
            {/* <TopBar/> */}
            <DesktopHeader/>
            {/* <NavMenu/> */}
            <MobileNav/>
        </div>
    );
};

export default Navbar;