import { createCategory, fetchCategories, updateCategory } from '@/redux/store/features/category/categorySlice';
import { X } from 'lucide-react';
import { use, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';

const CategoryModal = ({ isOpen, onClose, categoryData, isEditMode = false }) => {
  const [categoryTitle, setCategortyTitle] = useState('');
  const [description, setDescription] = useState('');

  const dispatch = useDispatch();

  useEffect(() => {
    if (isEditMode && categoryData) {
      setCategortyTitle(categoryData.category_title || '');
      setDescription(categoryData.description || '');
    } else {
      // Reset form when opening in create mode
      setCategortyTitle('');
      setDescription('');
    }
  }, [categoryData, isEditMode]);


  const handleSetCategory  = async () => {
    const payload = {
      category_title: categoryTitle,
      description,
    };

    try {
      if (isEditMode && categoryData) {
        // Update existing category
        await dispatch(
          updateCategory({
            id: categoryData.category_id,
            data: payload,
          })
        ).unwrap();

        toast.success('Category updated successfully!', {
          richColors: true,
        });
      } else {
        // Create new category
        await dispatch(createCategory(payload)).unwrap();
        toast.success('New category added successfully!', {
          richColors: true,
        });
      }

      // Refresh category list
      dispatch(fetchCategories());

      // Clear form and close modal
      setCategortyTitle('');
      setDescription('');
      onClose();
    } catch (error) {
      toast.error(
        error?.message || `Failed to ${isEditMode ? 'update' : 'add'} category. Please try again.`,
        {
          richColors: true,
        }
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-[6.61px] w-full max-w-md p-6 relative">
        {/* Close Icon */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 cursor-pointer">
          <X size={20} />
        </button>

        {/* Modal Content */}
        <h2 className="text-[15px] font-medium mb-2">Category Title</h2>
        <input
          type="text"
          value={categoryTitle}
          onChange={(e) => setCategortyTitle(e.target.value)}
          placeholder="Enter Category Title"
          className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm mb-4 focus:outline-none focus:ring-0"
        />

        <h2 className="text-[15px] font-medium mb-2">Description</h2>
        <div className="relative">
          <textarea
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={200}
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm h-[100px] resize-none focus:outline-none focus:ring-0"
          />
          <span className="absolute bottom-2 right-3 text-xs text-gray-400">{description.length}/200</span>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            className="cursor-pointer bg-[#7065F0] text-white text-[14px] font-[400] px-12 py-2 rounded-[5.6px]"
            onClick={handleSetCategory}
          >
            {isEditMode ? 'Update' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
