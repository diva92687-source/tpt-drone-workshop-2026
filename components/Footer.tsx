export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold text-orange-400">
            TPT Drone Workshop
          </h2>

          <p className="mt-4 text-gray-300">
            Department of Electronics and
            Communication Engineering,
            Thiagarajar Polytechnic College,
            Salem.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Event Details
          </h3>

          <p> 09 & 10 July 2026</p>
          <p> Salem</p>
          <p> ₹220 Registration Fee</p>
          <p> Participation Certificate</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Community
          </h3>

          <a
            href="https://chat.whatsapp.com/J02EgjwsGYF8lRwbcNcFVi"
            target="_blank"
            className="bg-green-500 px-5 py-3 rounded-xl inline-block"
          >
            Join WhatsApp Community
          </a>
        </div>

      </div>

      <div className="text-center mt-12 text-gray-400">
        © 2026 Thiagarajar Polytechnic College
      </div>
    </footer>
  );
}