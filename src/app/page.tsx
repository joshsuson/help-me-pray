import GeneratePrayer from "@/components/GeneratePrayer";


export default function Home() {

    return (
        <div className="p-6">
            <h1 className="block mt-24 mx-auto max-w-fit text-4xl lg:text-6xl font-bold">🙏 Help Me Pray 🙏</h1>
            <GeneratePrayer/>
        </div>
    );
}
