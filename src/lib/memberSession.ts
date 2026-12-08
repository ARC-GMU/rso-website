import { writable } from "svelte/store";
import { apiRoot } from "$lib/theme/content";
import type { SocialLink } from "$lib/socialLink";

const STORAGE_KEY = "arc-member-token";

export type MemberSubTeam = {
	id: string;
	name: string;
	slug: string;
	role: string;
};

export type MemberMedia = {
	url: string;
	type: string;
	caption: string;
	addedAt: string;
};

export type MemberProfile = {
	id: string;
	clubId: string;
	name: string;
	email: string;
	major: string;
	year: string;
	bio: string;
	links: SocialLink[];
	photoUrl: string;
	active: boolean;
	minutesLogged: number;
	subTeams: MemberSubTeam[];
	gallery: MemberMedia[];
};

export const member = writable<MemberProfile | null>(null);

export function storedToken(): string {
	if (typeof localStorage === "undefined") return "";
	try {
		return localStorage.getItem(STORAGE_KEY) ?? "";
	} catch {
		return "";
	}
}

function saveToken(token: string) {
	try {
		if (token) localStorage.setItem(STORAGE_KEY, token);
		else localStorage.removeItem(STORAGE_KEY);
	} catch (e) {
		console.error("Could not save the member session:", e);
	}
}

function authHeaders(): Record<string, string> {
	const token = storedToken();
	return token ? { Authorization: `Bearer ${token}` } : {};
}

async function send(path: string, options: RequestInit = {}) {
	const res = await fetch(`${apiRoot}${path}`, {
		...options,
		headers: { ...(options.headers ?? {}), ...authHeaders() }
	});

	if (!res.ok) {
		throw new Error((await res.text()).trim() || "Something went wrong.");
	}
	const text = await res.text();
	return text ? JSON.parse(text) : {};
}

function adopt(data: any) {
	if (data.token) saveToken(data.token);
	member.set(data as MemberProfile);
	return data as MemberProfile;
}

export async function login(identifier: string, password: string) {
	return adopt(
		await send("/public/members/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ identifier, password })
		})
	);
}

export async function register(name: string, email: string, password: string) {
	return adopt(
		await send("/public/members/register", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ name, email, password })
		})
	);
}

export async function loadProfile() {
	if (!storedToken()) {
		member.set(null);
		return null;
	}
	try {
		return adopt(await send("/public/members/me"));
	} catch {
		logout();
		return null;
	}
}

export async function saveProfile(updates: {
	name: string;
	email: string;
	major: string;
	year: string;
	bio: string;
	links: SocialLink[];
}) {
	return adopt(
		await send("/public/members/me", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(updates)
		})
	);
}

export async function changePassword(currentPassword: string, newPassword: string) {
	await send("/public/members/me/password", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ currentPassword, newPassword })
	});
}

export type UploadProgressHandler = (percent: number) => void;

function uploadWithProgress(
	path: string,
	body: FormData,
	onProgress?: UploadProgressHandler
): Promise<any> {
	return new Promise((resolve, reject) => {
		const request = new XMLHttpRequest();
		request.open("POST", `${apiRoot}${path}`);

		const token = storedToken();
		if (token) request.setRequestHeader("Authorization", `Bearer ${token}`);

		request.upload.onprogress = (event) => {
			if (onProgress && event.lengthComputable) {
				onProgress(Math.round((event.loaded / event.total) * 100));
			}
		};

		request.onload = () => {
			if (request.status >= 200 && request.status < 300) {
				onProgress?.(100);
				try {
					resolve(JSON.parse(request.responseText || "{}"));
				} catch {
					resolve({});
				}
				return;
			}
			reject(new Error(request.responseText.trim() || "Upload failed."));
		};

		request.onerror = () => reject(new Error("Upload failed."));
		request.send(body);
	});
}

export type AttendanceRecord = {
	id: string;
	meetingTitle: string;
	meetingDate: string | null;
	signedInAt: string;
	durationMinutes: number;
};

export async function fetchAttendanceHistory(): Promise<AttendanceRecord[]> {
	return await send("/public/members/me/attendance");
}

export type MemberProject = {
	id: string;
	name: string;
	slug: string;
	status: string;
	private: boolean;
	role: string;
};

export async function fetchMyProjects(): Promise<MemberProject[]> {
	return await send("/public/members/me/projects");
}

export type PublicMemberProfile = {
	clubId: string;
	name: string;
	email: string;
	major: string;
	year: string;
	bio: string;
	links: SocialLink[];
	photoUrl: string;
	active: boolean;
	joinedAt: string | null;
	meetingsAttended: number;
	minutesLogged: number;
	subTeams: MemberSubTeam[];
	gallery: MemberMedia[];
	projects: MemberProject[];
};

export async function uploadPhoto(file: File, onProgress?: UploadProgressHandler) {
	const body = new FormData();
	body.append("file", file);
	const data = await uploadWithProgress("/public/members/me/photo", body, onProgress);
	member.update((current) => (current ? { ...current, photoUrl: data.photoUrl } : current));
	return data.photoUrl as string;
}

export async function uploadMedia(
	file: File,
	caption: string,
	onProgress?: UploadProgressHandler
) {
	const body = new FormData();
	body.append("file", file);
	if (caption.trim()) body.append("caption", caption.trim());
	const data = await uploadWithProgress("/public/members/me/media", body, onProgress);
	const gallery = (data.gallery ?? []) as MemberMedia[];
	member.update((current) => (current ? { ...current, gallery } : current));
	return gallery;
}

export async function deleteMedia(url: string) {
	const data = await send(`/public/members/me/media?url=${encodeURIComponent(url)}`, {
		method: "DELETE"
	});
	const gallery = (data.gallery ?? []) as MemberMedia[];
	member.update((current) => (current ? { ...current, gallery } : current));
	return gallery;
}

export type ProjectUpdate = {
	id: string;
	projectId: string;
	title: string;
	body: string;
	images: string[];
	author: string;
	authorClubId?: string;
	authorMemberId?: string;
	authorPhotoUrl?: string;
	authorSubTeamId?: string;
	authorSubTeamSlug?: string;
	postedAt: string;
};

export async function uploadUpdateImage(file: File, onProgress?: UploadProgressHandler) {
	const body = new FormData();
	body.append("file", file);
	const data = await uploadWithProgress("/public/members/me/uploads", body, onProgress);
	return data.url as string;
}

export async function postProjectUpdate(update: {
	projectId: string;
	title: string;
	body: string;
	images: string[];
	authorSubTeamId: string;
}) {
	return (await send("/public/members/me/project-updates", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(update)
	})) as ProjectUpdate;
}

export async function editProjectUpdate(
	id: string,
	update: { title: string; body: string; images: string[]; authorSubTeamId: string }
) {
	await send(`/public/members/me/project-updates?id=${encodeURIComponent(id)}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(update)
	});
}

export async function deleteProjectUpdate(id: string) {
	await send(`/public/members/me/project-updates?id=${encodeURIComponent(id)}`, {
		method: "DELETE"
	});
}

export function logout() {
	saveToken("");
	member.set(null);
}
