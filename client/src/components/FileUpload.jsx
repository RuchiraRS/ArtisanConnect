import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { UploadCloud, X, Loader2 } from 'lucide-react';
import api from '../api/axios';

/**
 * Uploads one or more files to Cloudinary (via POST /api/uploads) and hands the
 * resulting secure URL(s) back to the parent through onUploaded.
 *
 * folder: logical Cloudinary subfolder, e.g. "courses", "products", "artisans", "exhibitions"
 * multiple: allow selecting/uploading more than one file at once
 * accept: input accept attribute, e.g. "image/*" or "image/*,video/*"
 */
export default function FileUpload({ folder = 'misc', multiple = false, accept = 'image/*,video/*', onUploaded, existingUrls = [] }) {
  const [urls, setUrls] = useState(existingUrls);
  const [uploading, setUploading] = useState(false);

  const handleChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      if (multiple) {
        const formData = new FormData();
        files.forEach((f) => formData.append('files', f));
        const { data } = await api.post(`/uploads/multiple?folder=${folder}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const newUrls = [...urls, ...data.files.map((f) => f.url)];
        setUrls(newUrls);
        onUploaded(newUrls);
      } else {
        const formData = new FormData();
        formData.append('file', files[0]);
        const { data } = await api.post(`/uploads?folder=${folder}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setUrls([data.url]);
        onUploaded(data.url);
      }
      toast.success('Uploaded to Cloudinary');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removeUrl = (url) => {
    const newUrls = urls.filter((u) => u !== url);
    setUrls(newUrls);
    onUploaded(multiple ? newUrls : '');
  };

  return (
    <div>
      <label className="flex items-center justify-center gap-2 border border-dashed border-ink/30 rounded-sm py-3 text-sm text-ink/60 cursor-pointer hover:border-madder hover:text-madder transition-colors">
        {uploading ? <Loader2 size={16} className="animate-spin" /> : <UploadCloud size={16} />}
        {uploading ? 'Uploading...' : multiple ? 'Upload images' : 'Upload image / video'}
        <input type="file" accept={accept} multiple={multiple} onChange={handleChange} className="hidden" disabled={uploading} />
      </label>

      {urls.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {urls.map((u) => (
            <div key={u} className="relative w-16 h-16 rounded-sm overflow-hidden bg-ink/5 group">
              {/\.(mp4|mov|webm)$/i.test(u) ? (
                <video src={u} className="w-full h-full object-cover" muted />
              ) : (
                <img src={u} alt="" className="w-full h-full object-cover" />
              )}
              <button
                type="button"
                onClick={() => removeUrl(u)}
                className="absolute top-0 right-0 bg-black/60 text-white p-0.5 opacity-0 group-hover:opacity-100"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
