"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Swal from "sweetalert2";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    college: "",
    year: "",
    address: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      // Email Check
      const { data: emailExists } = await supabase
        .from("registrations")
        .select("*")
        .eq("email", formData.email);

      if (emailExists && emailExists.length > 0) {
        Swal.fire({
          icon: "error",
          title: "Email Already Registered",
          text: "Please use another email.",
        });

        setLoading(false);
        return;
      }

      // Mobile Check
      const { data: mobileExists } = await supabase
        .from("registrations")
        .select("*")
        .eq("mobile", formData.mobile);

      if (mobileExists && mobileExists.length > 0) {
        Swal.fire({
          icon: "error",
          title: "Mobile Already Registered",
          text: "Please use another mobile number.",
        });

        setLoading(false);
        return;
      }

      // Insert Data
      const { error } = await supabase
        .from("registrations")
        .insert([
          {
            name: formData.name,
            email: formData.email,
            mobile: formData.mobile,
            college: formData.college,
            year: formData.year,
            address: formData.address,
          },
        ]);

      if (error) {
        throw error;
      }

      await Swal.fire({
        icon: "success",
        title: "Registration Successful 🎉",
        text:
          "Welcome to Drone Workshop 2026",
        confirmButtonText:
          "Join WhatsApp Community",
      });

      window.location.href =
        "https://chat.whatsapp.com/J02EgjwsGYF8lRwbcNcFVi";

    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Something Went Wrong",
        text:
          "Please try again later.",
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-sky-50 py-16 px-4">

      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-extrabold text-orange-500">
            Drone Workshop 2026
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Registration Form
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl p-8 space-y-6"
        >

          <div>
            <label className="block mb-2 font-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
              placeholder="Enter email"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Mobile Number
            </label>

            <input
              type="tel"
              name="mobile"
              required
              value={formData.mobile}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
              placeholder="Enter mobile"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              College Name
            </label>

            <input
              type="text"
              name="college"
              required
              value={formData.college}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
              placeholder="Enter college"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Year of Study
            </label>

            <input
              type="text"
              name="year"
              required
              value={formData.year}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
              placeholder="1st Year / 2nd Year / 3rd Year"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Address
            </label>

            <textarea
              name="address"
              required
              rows={4}
              value={formData.address}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
              placeholder="Enter address"
            />
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">

            <h3 className="font-bold text-orange-600 mb-2">
                <div className="bg-green-50 border border-green-300 rounded-2xl p-6 mb-6 text-center">

  <h2 className="text-2xl font-bold text-green-600">
    Join Official Workshop Community
  </h2>

  <p className="mt-3 text-gray-600">
    Get workshop updates, schedules,
    announcements and important information.
  </p>

  <a
    href="https://chat.whatsapp.com/J02EgjwsGYF8lRwbcNcFVi"
    target="_blank"
    className="inline-block mt-4 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold"
  >
    Join WhatsApp Community
  </a>

</div>
              Workshop Details
            </h3>

            <p> Date: 09 & 10 July 2026</p>
            <p> Venue: Thiagarajar Polytechnic College</p>
            <p> Registration Fee: ₹220</p>
            <p> Certificate Included</p>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg"
          >
            {loading
              ? "Submitting..."
              : "Register Now"}
          </button>

        </form>

      </div>

    </div>
  );
}