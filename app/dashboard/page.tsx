export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#06172A] text-white p-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto flex justify-between items-center py-6">
        <div>
          <h1 className="text-4xl font-bold">Security Operations Dashboard</h1>
          <p className="text-gray-400">
            Real-Time Voice Integrity Monitoring
          </p>
        </div>

        <div className="bg-green-600 px-4 py-2 rounded-full">
          System Online
        </div>
      </div>

      {/* Top Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 mt-6">

        <Card title="Active Calls" value="24" color="text-blue-400"/>
        <Card title="Human Voices" value="18" color="text-green-400"/>
        <Card title="AI Voices" value="4" color="text-yellow-400"/>
        <Card title="AI Clones" value="2" color="text-red-400"/>

      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 mt-10">

        {/* Incoming Call */}
        <div className="bg-[#0B2747] rounded-3xl border border-blue-800 p-8">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-400">Incoming Microsoft Teams Call</p>
              <h2 className="text-3xl font-bold mt-2">Rahul Sharma</h2>
              <p className="text-blue-300">Finance Department</p>
            </div>

            <div className="w-16 h-16 rounded-full bg-red-500 animate-pulse"></div>

          </div>

          <div className="mt-8 flex gap-4">

            <button className="flex-1 bg-green-600 py-4 rounded-xl font-bold">
              Accept
            </button>

            <button className="flex-1 bg-red-600 py-4 rounded-xl font-bold">
              Reject
            </button>

          </div>

        </div>

        {/* Risk Meter */}
        <div className="bg-[#0B2747] rounded-3xl border border-blue-800 p-8 text-center">

          <p className="text-gray-400">Voice Integrity Status</p>

          <h2 className="text-3xl font-bold text-red-400 mt-3">
            AI Clone
          </h2>

          <p className="text-gray-400 mt-2">
            Confidence: 98%
          </p>

          <div className="mt-8 flex justify-center">

            <div className="w-44 h-44 rounded-full border-[14px] border-red-500 flex items-center justify-center text-5xl font-bold">
              94%
            </div>

          </div>

          <p className="text-red-300 mt-6">
            High Risk — Immediate secondary verification recommended.
          </p>

        </div>

      </div>

      {/* Transcript */}
      <div className="max-w-7xl mx-auto mt-10 bg-[#0B2747] rounded-3xl border border-blue-800 p-8">

        <h2 className="text-2xl font-bold mb-6">
          Live Transcript
        </h2>

        <div className="space-y-5">

          <div className="border-l-4 border-blue-500 pl-4">
            <p className="text-gray-400 text-sm">00:03</p>
            <p>Hello Rahul, this is the finance office.</p>
          </div>

          <div className="border-l-4 border-yellow-500 pl-4">
            <p className="text-gray-400 text-sm">00:09</p>
            <p>Please approve today's payment immediately.</p>
          </div>

          <div className="border-l-4 border-red-500 pl-4">
            <p className="text-gray-400 text-sm">00:16</p>
            <p>Our system detected unusual voice characteristics.</p>
          </div>

        </div>

      </div>

      {/* Recommendation */}
      <div className="max-w-7xl mx-auto mt-10 bg-red-900/30 border border-red-700 rounded-3xl p-8">

        <h2 className="text-2xl font-bold text-red-300">
          Recommended Action
        </h2>

        <ul className="mt-5 space-y-3 text-gray-300 list-disc pl-6">
          <li>Do not approve financial transactions.</li>
          <li>Verify through an official callback.</li>
          <li>Enable multi-factor verification.</li>
          <li>Escalate to the security team.</li>
        </ul>

      </div>

    </main>
  );
}

function Card({
  title,
  value,
  color
}:{
  title:string;
  value:string;
  color:string;
}){

  return(

    <div className="bg-[#0B2747] border border-blue-800 rounded-2xl p-6">

      <p className="text-gray-400">{title}</p>

      <h2 className={`text-4xl font-bold mt-3 ${color}`}>
        {value}
      </h2>

    </div>

  )

}
