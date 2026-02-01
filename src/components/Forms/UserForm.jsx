import { useState } from 'react';
import { Eye, EyeOff, UserCircle, Mail, CreditCard, Lock, CheckCircle } from 'lucide-react';

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    id: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    
    if (!formData.id.trim()) {
      tempErrors.id = 'ID is required';
    }
    
    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      setSubmittedData({ ...formData });
      setFormData({
        name: '',
        email: '',
        id: '',
        password: ''
      });
      setShowPassword(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-200">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">User Registration</h2>
        <p className="text-slate-600 mb-8">Fill in your details to create an account</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              <UserCircle className="w-4 h-4 inline mr-2" />
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.name 
                  ? 'border-rose-400 focus:ring-rose-400' 
                  : 'border-slate-300 focus:ring-slate-400'
              }`}
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-rose-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              <Mail className="w-4 h-4 inline mr-2" />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.email 
                  ? 'border-rose-400 focus:ring-rose-400' 
                  : 'border-slate-300 focus:ring-slate-400'
              }`}
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-rose-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              <CreditCard className="w-4 h-4 inline mr-2" />
              User ID
            </label>
            <input
              type="text"
              name="id"
              value={formData.id}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.id 
                  ? 'border-rose-400 focus:ring-rose-400' 
                  : 'border-slate-300 focus:ring-slate-400'
              }`}
              placeholder="user123"
            />
            {errors.id && (
              <p className="mt-1 text-sm text-rose-600">{errors.id}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              <Lock className="w-4 h-4 inline mr-2" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all pr-12 ${
                  errors.password 
                    ? 'border-rose-400 focus:ring-rose-400' 
                    : 'border-slate-300 focus:ring-slate-400'
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-700 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-rose-600">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition-colors font-medium text-lg mt-6"
          >
            Submit
          </button>
        </form>

        {submittedData && (
          <div className="mt-8 p-6 bg-emerald-50 border-2 border-emerald-200 rounded-xl">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-6 h-6 text-emerald-600" />
              <h3 className="text-xl font-bold text-emerald-800">Submission Successful!</h3>
            </div>
            <div className="space-y-2 text-slate-700">
              <p><strong>Name:</strong> {submittedData.name}</p>
              <p><strong>Email:</strong> {submittedData.email}</p>
              <p><strong>ID:</strong> {submittedData.id}</p>
              <p><strong>Password:</strong> {'•'.repeat(submittedData.password.length)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserForm;