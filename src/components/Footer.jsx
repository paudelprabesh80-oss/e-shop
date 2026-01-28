const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 px-6 sm:px-10 lg:px-32">

      <div className="flex flex-col sm:flex-row sm:justify-between gap-8 sm:gap-0">
        
   
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-white">MyShop</h2>
          <p className="text-gray-400 text-sm">
            Your one-stop shop for electronics, clothing, and more!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8">
      
      

       
        
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white">Follow Us</h3>
          <div className="flex gap-3">
            <a href="#" className="hover:text-teal-400 transition">Facebook</a>
            <a href="#" className="hover:text-teal-400 transition">Instagram</a>
            <a href="#" className="hover:text-teal-400 transition">Twitter</a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} MyShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
