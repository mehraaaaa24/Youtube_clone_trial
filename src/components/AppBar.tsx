import { SearchBar } from "@/components/SearchBar";

export const AppBar = () => {
    return <div className="flex justify-between text-white">
        <div>
            Youtube Image
        </div>
        <SearchBar></SearchBar>
        <div>
            Sign In button
        </div>
    </div>
}