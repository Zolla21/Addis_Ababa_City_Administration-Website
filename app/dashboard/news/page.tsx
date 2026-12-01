"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

type NewsItem = {
  id: number;
  title: string;
  titleAmharic: string | null;
  titleOromo: string | null;
  content: string;
  image: string | null;
  imageDescription: string | null;
  video: string | null;
  category: string;
  status: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

const categories = [
  "General News",
  "Politics & Public Affairs",
  "Education & Health",
  "Sports News",
  "Business & Economy",
  "Transport & Infrastructure",
  "Culture & Tourism",
  "Technology & Community",
];

export default function NewsManagementPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [titleAmharic, setTitleAmharic] = useState("");
  const [titleOromo, setTitleOromo] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General News");
  const [status, setStatus] = useState("DRAFT");
  const [publishedAt, setPublishedAt] = useState("");

  const [image, setImage] = useState("");
  const [imageDescription, setImageDescription] = useState("");
  const [video, setVideo] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [imageUploading, setImageUploading] = useState(false);
  const [videoUploading, setVideoUploading] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadNews();
  }, []);

  async function loadNews() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/news");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load news.");
      }

      setNews(data.news || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load news."
      );
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setTitle("");
    setTitleAmharic("");
    setTitleOromo("");
    setContent("");
    setCategory("General News");
    setStatus("DRAFT");
    setPublishedAt("");

    setImage("");
    setImageDescription("");
    setVideo("");

    setImageFile(null);
    setVideoFile(null);

    setEditingId(null);
    setShowForm(false);

    setMessage("");
    setError("");
  }

  function openAddForm() {
    resetForm();
    setShowForm(true);
  }

  function openEditForm(item: NewsItem) {
    setEditingId(item.id);
    setTitle(item.title);
    setTitleAmharic(item.titleAmharic || "");
    setTitleOromo(item.titleOromo || "");
    setContent(item.content);

    setCategory(
      categories.includes(item.category)
        ? item.category
        : "General News"
    );

    setStatus(item.status);

    if (item.publishedAt) {
      const date = new Date(item.publishedAt);

      const localDate = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
      );

      setPublishedAt(localDate.toISOString().slice(0, 16));
    } else {
      setPublishedAt("");
    }

    setImage(item.image || "");
    setImageDescription(item.imageDescription || "");
    setVideo(item.video || "");

    setImageFile(null);
    setVideoFile(null);

    setMessage("");
    setError("");

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function uploadFile(
    file: File,
    type: "image" | "video"
  ): Promise<string | null> {
    try {
      if (type === "image") {
        setImageUploading(true);
      } else {
        setVideoUploading(true);
      }

      setError("");
      setMessage("");

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/news/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "File upload failed.");
      }

      return data.url;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "File upload failed."
      );

      return null;
    } finally {
      if (type === "image") {
        setImageUploading(false);
      } else {
        setVideoUploading(false);
      }
    }
  }

  async function handleImageChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("Photo size must not exceed 10 MB.");
      event.target.value = "";
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    setImageFile(file);

    const uploadedUrl = await uploadFile(file, "image");

    if (uploadedUrl) {
      setImage(uploadedUrl);
      setMessage("Photo uploaded successfully.");
    }
  }

  async function handleVideoChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const maxSize = 50 * 1024 * 1024;

    if (file.size > maxSize) {
      setError("Video size must not exceed 50 MB.");
      event.target.value = "";
      return;
    }

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      event.target.value = "";
      return;
    }

    setVideoFile(file);

    const uploadedUrl = await uploadFile(file, "video");

    if (uploadedUrl) {
      setVideo(uploadedUrl);
      setMessage("Video uploaded successfully.");
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!title.trim()) {
      setError("News title is required.");
      return;
    }

    if (!content.trim()) {
      setError("News content is required.");
      return;
    }

    if (!category) {
      setError("News category is required.");
      return;
    }

    if (imageUploading || videoUploading) {
      setError("Please wait until the file upload is complete.");
      return;
    }

    try {
      const payload = {
        title: title.trim(),
        titleAmharic: titleAmharic.trim() || null,
        titleOromo: titleOromo.trim() || null,
        content: content.trim(),
        image: image || null,
        imageDescription: imageDescription.trim() || null,
        video: video || null,
        category,
        status,
        publishedAt: publishedAt || null,
      };

      const response = await fetch("/api/news", {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          editingId
            ? {
                id: editingId,
                ...payload,
              }
            : payload
        ),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save news.");
      }

      setMessage(
        editingId
          ? "News updated successfully."
          : "News created successfully."
      );

      await loadNews();

      setTimeout(() => {
        resetForm();
      }, 700);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save news."
      );
    }
  }

  async function deleteNews(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this news item?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await fetch(`/api/news?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete news.");
      }

      setMessage("News deleted successfully.");

      await loadNews();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete news."
      );
    }
  }

  const filteredNews = news.filter((item) => {
    const searchMatch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.content.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      categoryFilter === "ALL" ||
      item.category === categoryFilter;

    const statusMatch =
      statusFilter === "ALL" ||
      item.status === statusFilter;

    return searchMatch && categoryMatch && statusMatch;
  });

  const totalNews = news.length;

  const publishedNews = news.filter(
    (item) => item.status === "PUBLISHED"
  ).length;

  const draftNews = news.filter(
    (item) => item.status === "DRAFT"
  ).length;

  const newsWithVideo = news.filter((item) => item.video).length;

  function formatDate(dateString: string | null) {
    if (!dateString) {
      return "Not scheduled";
    }

    return new Date(dateString).toLocaleString();
  }

  return (
    <main className="w-full min-w-0 overflow-x-hidden">
      <DashboardPageHeader
        title="News Management"
        description="Create, manage, publish and organize city news."
      />

      <div className="w-full min-w-0 py-5">
        {/* Page Actions */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              News Administration
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
              Manage City News
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Create and maintain official city news, announcements and media.
            </p>
          </div>

          {!showForm && (
            <button
              onClick={openAddForm}
              className="shrink-0 rounded-lg bg-[#123B5D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d2d46]"
            >
              + Add News
            </button>
          )}
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-xs font-medium text-green-700 sm:text-sm">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700 sm:text-sm">
            {error}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="h-1 w-full bg-[#D4A72C]" />

            <div className="p-4 md:p-5">
              <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                    News Content
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-[#123B5D]">
                    {editingId ? "Edit News" : "Add New News"}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Enter news information and upload media.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="shrink-0 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Title + Category */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      News Title
                    </label>

                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter news title"
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      News Category
                    </label>

                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    >
                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    News Title in Amharic (optional)
                  </label>
                  <input
                    type="text"
                    value={titleAmharic}
                    onChange={(e) => setTitleAmharic(e.target.value)}
                    placeholder="የዜናውን ርዕስ በአማርኛ ያስገቡ"
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    News Title in Afaan Oromo (optional)
                  </label>
                  <input
                    type="text"
                    value={titleOromo}
                    onChange={(e) => setTitleOromo(e.target.value)}
                    placeholder="Mata-duree oduu Afaan Oromootiin galchi"
                    className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    News Content / Paragraph
                  </label>

                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={6}
                    placeholder="Write the complete news paragraph or article content here..."
                    className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                {/* Photo Upload */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="mb-3">
                    <h3 className="text-base font-bold text-[#123B5D]">
                      News Photo
                    </h3>

                    <p className="mt-0.5 text-xs text-gray-500">
                      Upload one photo. Maximum file size: 10 MB.
                    </p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Upload Photo
                    </label>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-xs text-gray-700 file:mr-3 file:border-0 file:bg-[#123B5D] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#0d2d46]"
                    />

                    {imageFile && (
                      <p className="mt-1.5 text-xs text-gray-500">
                        Selected: {imageFile.name}
                      </p>
                    )}

                    {imageUploading && (
                      <p className="mt-1.5 text-xs font-medium text-[#123B5D]">
                        Uploading photo...
                      </p>
                    )}
                  </div>

                  {image && (
                    <div className="mt-4">
                      <p className="mb-1.5 text-xs font-semibold text-gray-700">
                        Photo Preview
                      </p>

                      <img
                        src={image}
                        alt={
                          imageDescription ||
                          title ||
                          "News photo"
                        }
                        className="max-h-56 max-w-full rounded-lg border border-gray-200 object-cover shadow-sm"
                      />
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Photo Description{" "}
                      <span className="font-normal text-gray-400">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      value={imageDescription}
                      onChange={(e) =>
                        setImageDescription(e.target.value)
                      }
                      rows={2}
                      placeholder="Write a description of the photo if necessary..."
                      className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>
                </div>

                {/* Video Upload */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="mb-3">
                    <h3 className="text-base font-bold text-[#123B5D]">
                      News Video
                    </h3>

                    <p className="mt-0.5 text-xs text-gray-500">
                      Upload a separate news video. Maximum file size: 50 MB.
                    </p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Upload Video
                    </label>

                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/ogg,video/quicktime"
                      onChange={handleVideoChange}
                      className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-xs text-gray-700 file:mr-3 file:border-0 file:bg-[#123B5D] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#0d2d46]"
                    />

                    {videoFile && (
                      <p className="mt-1.5 text-xs text-gray-500">
                        Selected: {videoFile.name}
                      </p>
                    )}

                    {videoUploading && (
                      <p className="mt-1.5 text-xs font-medium text-[#123B5D]">
                        Uploading video...
                      </p>
                    )}
                  </div>

                  {video && (
                    <div className="mt-4">
                      <p className="mb-1.5 text-xs font-semibold text-gray-700">
                        Video Preview
                      </p>

                      <video
                        src={video}
                        controls
                        className="max-h-64 w-full rounded-lg border border-gray-200 bg-black"
                      />
                    </div>
                  )}
                </div>

                {/* Status + Publication Date */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Status
                    </label>

                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="PUBLISHED">Published</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Publication Date
                    </label>

                    <input
                      type="datetime-local"
                      value={publishedAt}
                      onChange={(e) => setPublishedAt(e.target.value)}
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="flex flex-col gap-2 border-t border-gray-200 pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={
                      imageUploading || videoUploading
                    }
                    className="rounded-lg bg-[#123B5D] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0d2d46] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {imageUploading || videoUploading
                      ? "Uploading..."
                      : editingId
                      ? "Update News"
                      : "Save News"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium text-gray-500">
              Total News
            </p>

            <p className="mt-1 text-2xl font-bold text-[#123B5D]">
              {totalNews}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium text-gray-500">
              Published
            </p>

            <p className="mt-1 text-2xl font-bold text-green-600">
              {publishedNews}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium text-gray-500">
              Drafts
            </p>

            <p className="mt-1 text-2xl font-bold text-yellow-600">
              {draftNews}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium text-gray-500">
              With Video
            </p>

            <p className="mt-1 text-2xl font-bold text-[#123B5D]">
              {newsWithVideo}
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4">
            <div className="mb-3">
              <h2 className="text-base font-bold text-[#123B5D]">
                Search & Filter News
              </h2>

              <p className="mt-0.5 text-xs text-gray-500">
                Find news records by title, category or status.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="min-w-0">
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Search News
                </label>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search title, content or category..."
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />
              </div>

              <div className="min-w-0">
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Category
                </label>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  <option value="ALL">All Categories</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="DRAFT">Draft</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* News Table */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="text-base font-bold text-[#123B5D]">
              News Records
            </h2>

            <p className="mt-0.5 text-xs text-gray-500">
              {filteredNews.length} record
              {filteredNews.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-gray-500">
              Loading news...
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-500">
              No news records found.
            </div>
          ) : (
            <div className="max-w-full overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-[#123B5D] text-white">
                  <tr>
                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      News
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Category
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Media
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Status
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Published
                    </th>

                    <th className="px-3 py-3 text-right text-[11px] font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredNews.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-100 transition hover:bg-gray-50"
                    >
                      <td className="px-3 py-3 align-top">
                        <div className="max-w-sm">
                          <p className="text-sm font-bold text-gray-900">
                            {item.title}
                          </p>

                          <p className="mt-0.5 line-clamp-2 text-xs text-gray-500">
                            {item.content}
                          </p>

                          {item.imageDescription && (
                            <p className="mt-1.5 text-[11px] italic text-gray-400">
                              Photo: {item.imageDescription}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="px-3 py-3 align-top">
                        <span className="inline-flex max-w-[180px] rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#123B5D]">
                          {item.category}
                        </span>
                      </td>

                      <td className="px-3 py-3 align-top">
                        <div className="flex flex-wrap gap-1.5">
                          {item.image && (
                            <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700">
                              Photo
                            </span>
                          )}

                          {item.video && (
                            <span className="rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-semibold text-purple-700">
                              Video
                            </span>
                          )}

                          {!item.image && !item.video && (
                            <span className="text-[11px] text-gray-400">
                              None
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-3 py-3 align-top">
                        {item.status === "PUBLISHED" ? (
                          <span className="rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-bold text-green-700">
                            Published
                          </span>
                        ) : (
                          <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-[11px] font-bold text-yellow-700">
                            Draft
                          </span>
                        )}
                      </td>

                      <td className="whitespace-nowrap px-3 py-3 align-top text-xs text-gray-600">
                        {formatDate(item.publishedAt)}
                      </td>

                      <td className="px-3 py-3 align-top">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => openEditForm(item)}
                            className="rounded-lg border border-[#123B5D] px-2.5 py-1.5 text-xs font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => deleteNews(item.id)}
                            className="rounded-lg border border-red-500 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
