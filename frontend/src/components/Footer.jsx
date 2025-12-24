import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">E</div>
                <span className="text-xl font-bold">EduVision</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
                O'zbekistondagi eng zamonaviy ta'lim platformasi. 
                Biz bilan kelajak kasblarini o'rganing.
            </p>
        </div>

        {/* Links */}
        <div>
            <h4 className="font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Browse Courses</a></li>
                <li><a href="#" className="hover:text-white">Find Teachers</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
            </ul>
        </div>

        <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
        © 2025 EduVision. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;