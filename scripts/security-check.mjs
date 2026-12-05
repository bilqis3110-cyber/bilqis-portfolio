const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("Missing Supabase env");
  process.exit(1);
}

const headers = {
  apikey: key,
  Authorization: `Bearer ${key}`,
  "Content-Type": "application/json",
};

const worksResponse = await fetch(
  `${url}/rest/v1/works?select=id,title&limit=1`,
  { headers },
);
const works = await worksResponse.json();
const target = works[0];

const patchResponse = await fetch(
  `${url}/rest/v1/works?id=eq.${encodeURIComponent(target?.id ?? "")}`,
  {
    method: "PATCH",
    headers: { ...headers, Prefer: "return=representation" },
    body: JSON.stringify({ title: "HACKED" }),
  },
);

const messagesResponse = await fetch(
  `${url}/rest/v1/messages?select=id&limit=1`,
  { headers },
);

const galleryDelete = await fetch(
  `${url}/rest/v1/gallery?select=id&limit=1`,
  { headers },
);

console.log({
  anonReadWorks: { status: worksResponse.status, count: works.length },
  anonPatchWork: {
    status: patchResponse.status,
    body: (await patchResponse.text()).slice(0, 240),
  },
  anonReadMessages: {
    status: messagesResponse.status,
    body: (await messagesResponse.text()).slice(0, 120),
  },
  anonReadGallery: { status: galleryDelete.status },
});
