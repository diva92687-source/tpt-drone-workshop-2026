"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-sky-50 px-6">

      <div className="max-w-6xl mx-auto text-center">

        <p className="text-orange-500 font-bold text-xl tracking-wider uppercase">
          Thiagarajar Polytechnic College
        </p>

        <h1 className="mt-6 text-6xl md:text-8xl font-black leading-none">

          <span className="block text-slate-900">
            TWO-DAY
          </span>

          <span className="block text-orange-500 my-2">
            DRONE
          </span>

          <span className="block text-slate-900">
            WORKSHOP
          </span>

        </h1>

        <div className="w-40 h-1 bg-orange-500 mx-auto rounded-full mt-6"></div>

        <p className="mt-10 text-xl text-gray-600 max-w-3xl mx-auto leading-9">

          Learn Drone Assembly, Programming,
          Flight Simulation and Real World Applications
          through Hands-On Practical Training.

        </p>

        <div className="mt-12 flex justify-center">

          <Link
            href="/register"
            className="primary-btn text-xl"
          >
            Register Now
          </Link>

        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-16">

          <div className="card text-center">
            <h3 className="text-gray-500">
              Duration
            </h3>

            <p className="text-3xl font-bold text-orange-500 mt-2">
              2 Days
            </p>
          </div>

          <div className="card text-center">
            <h3 className="text-gray-500">
              Workshop Fee
            </h3>

            <p className="text-3xl font-bold text-orange-500 mt-2">
              ₹220
            </p>
          </div>

          <div className="card text-center">
            <h3 className="text-gray-500">
              Training Mode
            </h3>

            <p className="text-3xl font-bold text-sky-500 mt-2">
              Practical
            </p>
          </div>

          <div className="card text-center">
            <h3 className="text-gray-500">
              Certificate
            </h3>

            <p className="text-3xl font-bold text-green-500 mt-2">
              Provided
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}