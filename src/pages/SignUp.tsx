
import React, { useState } from 'react';
import { X, Upload, User, Mail,Image, Lock } from 'lucide-react';


interface SignUpProps {
  isOpen: boolean;
  onClose: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    profilePicture: null as File | null,
    bio: '',
    favouriteFood: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Signup form:', formData);
    alert('Signup is successful!');
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (!isOpen) return null;

  function setIsSignUpOpen(arg0: boolean): void {
    throw new Error('Function not implemented.');
  }

  function setIsLoginOpen(arg0: boolean): void {
    throw new Error('Function not implemented.');
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Sign Up</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-color-violet">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium rounded-[20px] width-[20px] text-gray-700 mb-2">
                  <User className="h-4 w-4 inline mr-1" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-[20px] focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="h-4 w-4 inline mr-1" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Image className="h-4 w-4 inline mr-1" />
                  Profile Picture
                </label>
                <input
                  type="file"
                  name="profilePicture"
                  accept="image/*"
                  onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                  setFormData((prev) => ({
                  ...prev,
                  profilePicture: file,
                   }));
                 }
            }}
               required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

    <div className="grid md:grid-cols-2 gap-4">
    <div>
    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="password">
     <Lock className="h-4 w-4 inline mr-1" />
      Password
    </label>
    <input
      id="password"
      type="password"
      name="password"
      value={formData.password}
      onChange={handleChange}
      required
      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
    />
  </div>
</div>

            <div>
              <label className="block text-sm font-medium rounded-lg text-gray-700 mb-2 focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={3}
                placeholder="Write your bio..."
                className="w-full p-3 border border-gray-300 rounded-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div className="flex justify-end space-x-4">
              {/* <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button> */}
              <button
                type="submit"
                className="px-4 py-3 bg-amber-600 text-white rounded-[50px] hover:bg-blue-600 transition-colors"
              >
                SignUp
              </button>

            </div>
          </form>
          <div className='flex flex-rows '>
            <p className='mr-4'> Don't have an account?</p>
          
           <button
                  type="button"
                  onClick={() => setIsLoginOpen(true)}
                  className="text-amber-600 hover:underline text-sm"
                >
                  Login
                                  </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
