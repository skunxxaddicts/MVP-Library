import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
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

export function AdminEditBookPage() {
  const { user } = useAppSelector((state) => state.auth);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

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

  const [_coverImage, setCoverImage] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);

  // Fetch book details
  const { data: book, isLoading } = useQuery({
    queryKey: ['book', id],
    queryFn: () => booksApi.getBookById(id!),
    enabled: !!id,
  });

  // Update book mutation
  const updateBookMutation = useMutation({
    mutationFn: (data: any) => booksApi.updateBook(id!, data),
    onSuccess: () => {
      toast.success('Book updated successfully!', {
        description: 'The book details have been updated',
      });
      navigate('/admin/books');
    },
    onError: () => {
      toast.error('Failed to update book', {
        description: 'Please try again or contact support',
      });
    },
  });

  // Populate form when book data is loaded
  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author.name,
        category: book.category.name,
        pages: book.publishedYear?.toString() || '320', // Using publishedYear as placeholder for pages
        description: book.description,
      });

      if (book.coverImage) {
        setCoverImagePreview(book.coverImage);
      }
    }
  }, [book]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          coverImage: 'File size must be less than 5MB',
        }));
        return;
      }

      if (!file.type.match(/image\/(png|jpg|jpeg)/)) {
        setErrors((prev) => ({
          ...prev,
          coverImage: 'Only PNG or JPG files are allowed',
        }));
        return;
      }

      setCoverImage(file);
      setErrors((prev) => ({ ...prev, coverImage: '' }));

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

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.pages.trim()) {
      newErrors.pages = 'Number of pages is required';
    } else if (isNaN(Number(formData.pages)) || Number(formData.pages) <= 0) {
      newErrors.pages = 'Please enter a valid number';
    }
    if (!formData.description.trim())
      newErrors.description = 'Description is required';

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // TODO: The form needs to be updated to collect all required fields
      // For now, using placeholder values
      updateBookMutation.mutate({
        title: formData.title,
        description: formData.description,
        coverImage: coverImagePreview || undefined,
        // Note: These fields need proper implementation:
        // - isbn, publishedYear, authorId, categoryId, totalCopies, availableCopies
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <AdminHeader userName={user?.name} />
        <main className="flex-1 flex items-center justify-center shadow-page">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600" />
            <p className="mt-4 text-gray-600">Loading book details...</p>
          </div>
        </main>
      </div>
    );
  }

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
            <h1 className="text-3xl font-bold text-gray-900">Edit Book</h1>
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
