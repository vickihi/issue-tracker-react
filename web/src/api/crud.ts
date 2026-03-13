export async function getList(url: string) {
    const res = await fetch(url);
    return res.json();
}

export async function createItem(url: string, data: any) {
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return res.json();
}

export async function updateItem(url: string, id: number, data: any) {
    const res = await fetch(`${url}${id}/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return res.json();
}

export async function deleteItem(url: string, id: number) {
    await fetch(`${url}${id}/`, {
        method: "DELETE",
    });
}
