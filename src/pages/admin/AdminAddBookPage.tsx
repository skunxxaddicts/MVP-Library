import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppSelector } from '@/store/hooks';
import { booksApi } from '@/lib/api/books';

const categories = [
  { id: '1', name: 'Fiction' },
  { id: '2', name: 'Non-Fiction' },
  { id: '3', name: 'Self-Improvement' },
  { id: '4', name: 'Finance & Economics' },
  { id: '5', name: 'Science' },
  { id: '6', name: 'Education' },
];

export function AdminAddBookPage() {
  const { user } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  // Create book mutation
  const createBookMutation = useMutation({
    mutationFn: booksApi.createBook,
    onSuccess: () => {
      toast.success('Book added successfully!', {
        description: 'The book has been added to the library',
      });
      navigate('/admin/books');
    },
    onError: () => {
      toast.error('Failed to add book', {
        description: 'Please try again or contact support',
      });
    },
  });

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    pages: '',
    description: '',
  });

  const [errors, setErrors] = useState({
    title: '',
    author: '',
    category: '',
    pages: '',
    description: '',
    coverImage: '',
  });

  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value }));
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: '' }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          coverImage: 'File size must be less than 5MB',
        }));
        return;
      }

      // Validate file type
      if (!file.type.match(/image\/(png|jpg|jpeg)/)) {
        setErrors((prev) => ({
          ...prev,
          coverImage: 'Only PNG or JPG files are allowed',
        }));
        return;
      }

      setCoverImage(file);
      setErrors((prev) => ({ ...prev, coverImage: '' }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteImage = () => {
    setCoverImage(null);
    setCoverImagePreview(null);
  };

  const validateForm = () => {
    const newErrors = {
      title: '',
      author: '',
      category: '',
      pages: '',
      description: '',
      coverImage: '',
    };

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.pages.trim()) {
      newErrors.pages = 'Number of pages is required';
    } else if (isNaN(Number(formData.pages)) || Number(formData.pages) <= 0) {
      newErrors.pages = 'Please enter a valid number';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!coverImage) {
      newErrors.coverImage = 'Cover image is required';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // TODO: The form needs to be updated to collect all required fields:
      // - isbn, publishedYear, totalCopies, availableCopies
      // - Convert author/category to IDs
      // - Upload image and get URL

      // For now, using placeholder values
      createBookMutation.mutate({
        title: formData.title,
        description: formData.description,
        isbn: '978-0000000000', // TODO: Add ISBN field to form
        publishedYear: new Date().getFullYear(), // TODO: Add year field
        coverImage: coverImagePreview || undefined,
        authorId: parseInt(formData.author) || 1, // TODO: Author should be ID not name
        categoryId: parseInt(formData.category) || 1,
        totalCopies: parseInt(formData.pages) || 1, // TODO: Separate total copies field
        availableCopies: parseInt(formData.pages) || 1, // TODO: Separate available copies field
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AdminHeader userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-8 max-w-2xl">
          {/* Back Button and Title */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/admin/books')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Add Book</h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Title
              </label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`h-12 ${errors.title ? 'border-red-500' : ''}`}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-500">{errors.title}</p>
              )}
            </div>

            {/* Author */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Author
              </label>
              <Input
                name="author"
                value={formData.author}
                onChange={handleChange}
                className={`h-12 ${errors.author ? 'border-red-500' : ''}`}
              />
              {errors.author && (
                <p className="mt-1 text-sm text-red-500">{errors.author}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Category
              </label>
              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger
                  className={`h-12 ${errors.category ? 'border-red-500' : ''}`}
                >
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-500">{errors.category}</p>
              )}
            </div>

            {/* Number of Pages */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Number of Pages
              </label>
              <Input
                name="pages"
                type="number"
                value={formData.pages}
                onChange={handleChange}
                className={`h-12 ${errors.pages ? 'border-red-500' : ''}`}
              />
              {errors.pages && (
                <p className="mt-1 text-sm text-red-500">{errors.pages}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Description
              </label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={`min-h-[120px] resize-none ${
                  errors.description ? 'border-red-500' : ''
                }`}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-500">{errors.description}</p>
              )}
            </div>

            {/* Cover Image */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Cover Image
              </label>

              {coverImagePreview ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  <div className="flex flex-col items-center">
                    <img
                      src={coverImagePreview}
                      alt="Cover preview"
                      className="max-w-xs max-h-64 object-contain mb-4"
                    />
                    <div className="flex gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById('cover-input')?.click()}
                        className="rounded-full"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Change Image
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleDeleteImage}
                        className="rounded-full text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Delete Image
                      </Button>
                    </div>
                    <p className="mt-3 text-sm text-gray-500">
                      PNG or JPG (max. 5mb)
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  className={`border-2 border-dashed ${
                    errors.coverImage ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg p-12 text-center cursor-pointer hover:border-gray-400 transition-colors`}
                  onClick={() => document.getElementById('cover-input')?.click()}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Upload className="w-6 h-6 text-gray-600" />
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      <span className="text-blue-600 font-medium">
                        Click to upload
                      </span>{' '}
                      or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG or JPG (max. 5mb)
                    </p>
                  </div>
                </div>
              )}

              <input
                id="cover-input"
                type="file"
                accept="image/png,image/jpg,image/jpeg"
                onChange={handleImageChange}
                className="hidden"
              />

              {errors.coverImage && (
                <p className="mt-1 text-sm text-red-500">{errors.coverImage}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold"
            >
              Save
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
