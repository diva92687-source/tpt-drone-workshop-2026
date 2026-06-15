"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

interface Student {
  id: number;
  name: string;
  email: string;
  mobile: string;
  college: string;
  year: string;
  address: string;
}

export default function Dashboard() {
  const router = useRouter();

  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const isLoggedIn =
      sessionStorage.getItem(
        "adminLoggedIn"
      );

    if (!isLoggedIn) {
      router.push("/admin");
      return;
    }

    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const { data, error } =
      await supabase
        .from("registrations")
        .select("*")
        .order("id", {
          ascending: false,
        });

    if (!error && data) {
      setStudents(data);
    }
  };

  const deleteStudent = async (
    id: number
  ) => {
    const result = await Swal.fire({
      title: "Delete Student?",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    await supabase
      .from("registrations")
      .delete()
      .eq("id", id);

    fetchStudents();

    Swal.fire(
      "Deleted",
      "",
      "success"
    );
  };
  const exportToExcel = () => {
  const worksheet = XLSX.utils.json_to_sheet(
    students.map((student) => ({
      Name: student.name,
      Email: student.email,
      Mobile: student.mobile,
      College: student.college,
      Year: student.year,
      Address: student.address,
    }))
  );

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Registrations"
  );

  const excelBuffer = XLSX.write(
    workbook,
    {
      bookType: "xlsx",
      type: "array",
    }
  );

  const fileData = new Blob(
    [excelBuffer],
    {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }
  );

  saveAs(
    fileData,
    "Drone_Workshop_Registrations.xlsx"
  );
};

  const logout = () => {
    sessionStorage.removeItem(
      "adminLoggedIn"
    );

    router.push("/admin");
  };

  const filteredStudents =
    students.filter((student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

       <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <h1 className="text-4xl font-bold text-orange-500">
            Dashboard
          </h1>

         <div className="flex gap-3">

  <button
       onClick={exportToExcel}
       className="bg-green-500 text-white px-5 py-2 rounded-xl"
      >
        Export Excel
       </button>

      <button
            onClick={logout}
    className="bg-red-500 text-white px-5 py-2 rounded-xl"
      >
    Logout
  </button>

</div>

        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3>Total Students</h3>

            <p className="text-4xl font-bold text-orange-500">
              {students.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3>Workshop Fee</h3>

            <p className="text-4xl font-bold text-sky-500">
              ₹220
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3>Status</h3>

            <p className="text-4xl font-bold text-green-500">
              Active
            </p>
          </div>

        </div>

        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full mb-6 p-4 rounded-xl border"
        />

        <div className="overflow-x-auto bg-white rounded-2xl shadow">

          <table className="w-full">

            <thead>
              <tr className="bg-orange-500 text-white">

                <th className="p-4">
                  Name
                </th>

                <th className="p-4">
                  Email
                </th>

                <th className="p-4">
                  Mobile
                </th>

                <th className="p-4">
                  College
                </th>

                <th className="p-4">
                  Year
                </th>

                <th className="p-4">
                  Action
                </th>

              </tr>
            </thead>

            <tbody>

              {filteredStudents.map(
                (student) => (
                  <tr
                    key={student.id}
                    className="border-b"
                  >
                    <td className="p-4">
                      {student.name}
                    </td>

                    <td className="p-4">
                      {student.email}
                    </td>

                    <td className="p-4">
                      {student.mobile}
                    </td>

                    <td className="p-4">
                      {student.college}
                    </td>

                    <td className="p-4">
                      {student.year}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          deleteStudent(
                            student.id
                          )
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}