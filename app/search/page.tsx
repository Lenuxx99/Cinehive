
import SearchPage_ from "@/components/searchPage";
export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ userinput?: string }>;
}) {
    const params = await searchParams;
    const userinput = params.userinput ?? "";
    console.log(userinput)
    return (
        <div>
            <SearchPage_ userinput = {userinput}/>
        </div>
    );
}
