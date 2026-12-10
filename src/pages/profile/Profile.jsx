
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLock,
  FaSignOutAlt,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import { logout as logoutApi } from "../../api/auth.api";

import ProfileSection from "../../components/profile/ProfileSection";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [name, setName] = useState(
    user?.name || user?.fullName || user?.username || "Customer"
  );

  const [email, setEmail] = useState(user?.email || "");

  const [phone, setPhone] = useState(
    user?.phone || user?.phoneNumber || ""
  );

  const [addresses, setAddresses] = useState([]);

  const [address, setAddress] = useState({
    country: "",
    city: "",
    street: "",
    building: "",
    postalCode: "",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Theme-aware text colors
  const primaryText = "text-[var(--text-primary)]";
  const secondaryText = "text-[var(--text-secondary)]";
  const mutedText = "text-[var(--text-muted)]";

  // Input styling
  const inputStyle = `
    w-full rounded-lg border border-[var(--border-app)]
    bg-[var(--bg-surface)] px-4 py-3 text-sm
    text-[var(--text-primary)] outline-none transition
    placeholder:text-[var(--text-muted)]
    focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
  `;

  const secondaryButton = `
    rounded-lg border border-indigo-500 px-4 py-2
    text-sm font-medium text-indigo-500 transition
    hover:bg-indigo-500/10
  `;

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logoutApi();
    } catch (error) {
      console.error("Backend logout error:", error);
    } finally {
      logout();
      navigate("/login", { replace: true });
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setEditing(false);
    alert("Profile editing is not connected to the API yet.");
  };

  const handleAddressChange = (e) => {
    setAddress((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAddAddress = (e) => {
    e.preventDefault();

    if (
      !address.country.trim() ||
      !address.city.trim() ||
      !address.street.trim()
    ) {
      alert("Please fill in Country, City and Street.");
      return;
    }

    setAddresses((prev) => [...prev, { ...address }]);

    setAddress({
      country: "",
      city: "",
      street: "",
      building: "",
      postalCode: "",
    });
  };

  const handleDeleteAddress = (index) => {
    setAddresses((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("New password and confirmation do not match.");
      return;
    }

    alert("Change password API is not connected yet.");
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg-app)] px-4 py-8 transition-colors duration-200 md:px-8">
      <div className="mx-auto max-w-[864px]">

        {/* Page Title */}
        <h1 className={`mb-8 text-2xl font-bold text-[var(--heading-color)]`}>
          My Profile
        </h1>

        {/* Profile Information */}
        <ProfileSection
          title="Personal Information"
          icon={<FaUser />}
        >
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[var(--border-app)] bg-indigo-500/10">
              <FaUser className="text-4xl text-indigo-500" />
            </div>

            <div className="min-w-0">
              <h2 className={`text-lg font-semibold ${primaryText}`}>
                {name}
              </h2>

              <p className={`break-all text-sm ${mutedText}`}>
                {email}
              </p>

              <p className="mt-1 text-xs text-indigo-500">
                {user?.role || "Customer"}
              </p>
            </div>
          </div>

          <div className={`mb-6 space-y-3 text-sm ${secondaryText}`}>
            <p className="flex items-center gap-3">
              <FaEnvelope className="shrink-0 text-indigo-500" />
              {email}
            </p>

            <p className="flex items-center gap-3">
              <FaPhone className="shrink-0 text-indigo-500" />
              {phone || "No phone number"}
            </p>
          </div>

          {editing && (
            <form
              onSubmit={handleProfileSubmit}
              className="mb-5 space-y-3"
            >
              <input
                className={inputStyle}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                required
              />

              <input
                className={inputStyle}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
              />

              <input
                className={inputStyle}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
              />

              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Save Changes
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={() => setEditing((prev) => !prev)}
            className={secondaryButton}
          >
            {editing ? "Cancel Editing" : "Edit Profile"}
          </button>
        </ProfileSection>

        {/* Addresses */}
        <ProfileSection
          title="Addresses"
          icon={<FaMapMarkerAlt />}
        >
          {addresses.length === 0 ? (
            <p className={`mb-4 text-sm ${mutedText}`}>
              No addresses yet.
            </p>
          ) : (
            <div className="mb-5 space-y-3">
              {addresses.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-app)] bg-[var(--bg-surface)] p-4"
                >
                  <div className={`text-sm ${secondaryText}`}>
                    <p className={`font-semibold ${primaryText}`}>
                      {item.city}, {item.country}
                    </p>

                    <p>{item.street}</p>

                    <p>
                      {item.building} {item.postalCode}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(index)}
                    className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"
                    aria-label="Delete address"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleAddAddress}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                name="country"
                value={address.country}
                onChange={handleAddressChange}
                placeholder="Country"
                className={inputStyle}
                required
              />

              <input
                name="city"
                value={address.city}
                onChange={handleAddressChange}
                placeholder="City"
                className={inputStyle}
                required
              />

              <input
                name="street"
                value={address.street}
                onChange={handleAddressChange}
                placeholder="Street"
                className={inputStyle}
                required
              />

              <input
                name="building"
                value={address.building}
                onChange={handleAddressChange}
                placeholder="Building"
                className={inputStyle}
              />

              <input
                name="postalCode"
                value={address.postalCode}
                onChange={handleAddressChange}
                placeholder="Postal code"
                className={`${inputStyle} sm:col-span-2`}
              />
            </div>

            <button
              type="submit"
              className="mt-4 flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <FaPlus />
              Add Address
            </button>
          </form>
        </ProfileSection>

        {/* Change Password */}
        <ProfileSection
          title="Change Password"
          icon={<FaLock />}
        >
          {showPasswordForm && (
            <form
              onSubmit={handlePasswordSubmit}
              className="mb-5 space-y-3"
            >
              <input
                type="password"
                name="currentPassword"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Current password"
                className={inputStyle}
                required
              />

              <input
                type="password"
                name="newPassword"
                value={passwords.newPassword}
                onChange={handlePasswordChange}
                placeholder="New password"
                className={inputStyle}
                required
              />

              <input
                type="password"
                name="confirmPassword"
                value={passwords.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                className={inputStyle}
                required
              />

              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Save Password
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={() => setShowPasswordForm((prev) => !prev)}
            className={secondaryButton}
          >
            {showPasswordForm ? "Cancel" : "Change Password"}
          </button>
        </ProfileSection>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 py-3.5 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FaSignOutAlt />
          {loggingOut ? "Logging out..." : "Logout"}
        </button>

      </div>
    </div>
  );
}
