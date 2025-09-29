import logo3 from '../assets/logo3.png';
import moment from 'moment';
const Header = () => {
    return (
          <div className='flex flex-col justify-center items-center gap-2 py-3 text-center'>
              <div className="logo">
                <img className='w-40 sm:w-60 md:w-[300px] mx-auto' src={logo3} alt="The Morning News" />
              </div>
              <h2 className='text-gray-500 text-sm sm:text-base'>Journalism Without Fear or Favour</h2>
              <p className='text-xs sm:text-sm'>{moment().format("dddd, MMMM Do YYYY")}</p>
        </div>
    );
};

export default Header;