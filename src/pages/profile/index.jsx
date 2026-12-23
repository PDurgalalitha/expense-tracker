import { useEffect, useState } from "react";
import { PUT } from "../../services/api";
import "./index.css";
import { CommonButton } from "../../commonComponents/Button";
import { apiUrl } from "../../utils/url";

const Profile = () => {
  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    savingsPercentage: "",
    expensePercentage: "",
    others: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("userDetails");

      if (!storedUser) {
        setMessage({
          type: "error",
          text: "User details not found. Please log in again.",
        });
        return;
      }

      const userDetails = JSON.parse(storedUser);

      setUser(userDetails);

      setFormData({
        savingsPercentage: userDetails.savingsPercentage ?? "",
        expensePercentage: userDetails.expensePercentage ?? "",
        others: userDetails.others ?? "",
      });
    } catch (error) {
      console.error("Error reading user details:", error);

      setMessage({
        type: "error",
        text: "Unable to load user details.",
      });
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage({ type: "", text: "" });
  };

  const savings = Number(formData.savingsPercentage);
  const expenses = Number(formData.expensePercentage);
  const others = Number(formData.others);

  const totalPercentage =
    savings + expenses + others;

  const isValidPercentage = (value) =>
    value !== "" &&
    Number.isFinite(Number(value)) &&
    Number(value) >= 0 &&
    Number(value) <= 100;

  const allPercentagesValid =
    isValidPercentage(formData.savingsPercentage) &&
    isValidPercentage(formData.expensePercentage) &&
    isValidPercentage(formData.others);

  const isTotalValid =
    allPercentagesValid && totalPercentage === 100;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user?.id) {
      setMessage({
        type: "error",
        text: "User ID not found. Please log in again.",
      });
      return;
    }

    if (!allPercentagesValid) {
      setMessage({
        type: "error",
        text: "Please enter valid percentages between 0 and 100.",
      });
      return;
    }

    if (!isTotalValid) {
      setMessage({
        type: "warning",
        text: `The total percentage must be 100%. Current total: ${totalPercentage}%.`,
      });
      return;
    }

    const updatedUser = {
      firstName: user.firstName,
      lastName: user.lastName,
      password: user.password,
      savingsPercentage: String(formData.savingsPercentage),
      expensePercentage: String(formData.expensePercentage),
      others: String(formData.others),
      id: String(user.id),
    };

    try {
      setLoading(true);
      setMessage({ type: "", text: "" });

      const response = await PUT(
        `${apiUrl.users}/${user.id}`,
        updatedUser
      );

      // Keep localStorage synchronized with the updated user data.
      const savedUser = {
        ...user,
        ...response.data,
        ...updatedUser,
      };

      localStorage.setItem(
        "userDetails",
        JSON.stringify(savedUser)
      );

      setUser(savedUser);

      setMessage({
        type: "success",
        text: "Profile updated successfully!",
      });
    } catch (error) {
      console.error("Error updating profile:", error);

      setMessage({
        type: "error",
        text: "Unable to update profile. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="profile-container">
        {message.text && (
          <p className={`profile-message ${message.type}`}>
            {message.text}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>My Profile</h2>
        <p>Manage your personal details and budget allocation.</p>
      </div>

      <div className="profile-card">
        <div className="profile-user-info">
          <div className="profile-avatar">
            {user.firstName?.charAt(0)?.toUpperCase()}
          </div>

          <div>
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p>Personal Expense Tracker</p>
          </div>
        </div>

        <form >
          <h3>Monthly Budget Allocation</h3>

          <p className="profile-description">
            Set how you want to distribute your monthly income.
            The combined percentage must equal to 100%.
          </p>

          <div className="percentage-fields">
            <div className="profile-field">
              <label htmlFor="savingsPercentage">
                Savings Percentage (%)
              </label>
              <input
                id="savingsPercentage"
                type="number"
                name="savingsPercentage"
                min="0"
                max="100"
                step="any"
                value={formData.savingsPercentage}
                onChange={handleChange}
                
              />
            </div>

            <div className="profile-field">
              <label htmlFor="expensePercentage">
                Expense Percentage (%)
              </label>
              <input
                id="expensePercentage"
                type="number"
                name="expensePercentage"
                min="0"
                max="100"
                step="any"
                value={formData.expensePercentage}
                onChange={handleChange}
                
              />
            </div>

            <div className="profile-field">
              <label htmlFor="others">
                Others Percentage (%)
              </label>
              <input
                id="others"
                type="number"
                name="others"
                min="0"
                max="100"
                step="any"
                value={formData.others}
                onChange={handleChange}
               
              />
            </div>
          </div>

          <div
            className={`percentage-total ${
              isTotalValid ? "valid" : "invalid"
            }`}
          >
            <span>Total Percentage</span>
            <strong>{totalPercentage}% / 100%</strong>
          </div>

          {!isTotalValid && allPercentagesValid && (
            <p className="percentage-warning">
              Warning: The combined percentage must be exactly 100%.
            </p>
          )}

          {message.text && (
            <p className={`profile-message ${message.type}`}>
              {message.text}
            </p>
          )}
          


          <CommonButton
              color = '#fff'
              size = 'medium'
              loading = {loading}
              disabled = {loading}
              fullWidth = {true}
              type = 'submit'
              className='profile-button'
              onClick={handleSubmit}
          > {loading ? "Saving..." : "Save Changes"}
          </CommonButton>

         
        </form>
      </div>
    </div>
  );
};

export default Profile;