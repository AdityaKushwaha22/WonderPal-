import { Bluetooth, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useGoogleLogin, googleLogout } from "@react-oauth/google";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function Header() {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useGoogleLogin({
    onSuccess: (codeResp) => getUserProfile(codeResp),
    onError: (error) => {
      console.error(error);
      setError("Google sign-in failed. Try again.");
    },
  });

  const getUserProfile = (tokenInfo) => {
    setLoading(true);
    setError(null);
    axios
      .get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
        headers: {
          Authorization: `Bearer ${tokenInfo?.access_token}`,
          Accept: "application/json",
        },
      })
      .then((resp) => {
        localStorage.setItem("user", JSON.stringify(resp.data));
        setUser(resp.data);
        setOpenDialog(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch profile.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="p-4 shadow-md flex justify-between items-center px-6 w-full bg-white sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <img src="travellogo.svg" alt="Logo" height={70} width={70} className="rounded" />
        <h2 className="font-bold text-xl text-[#333]">Wonder Pal</h2>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <a href="/create-trip">
              <Button variant="outline" className="rounded-full hover:bg-gray-100 transition">
                + Create Trip
              </Button>
            </a>
            <a href="/my-trips">
              <Button variant="outline" className="rounded-full hover:bg-gray-100 transition">
                My Trips
              </Button>
            </a>
            <Popover>
              <PopoverTrigger>
                <img
                  src={user?.picture}
                  alt="User"
                  className="h-[36px] w-[36px] rounded-full border hover:ring-2 ring-gray-300 transition ml-2"
                />
              </PopoverTrigger>
              <PopoverContent className="w-32 text-center py-2">
                <p className="font-medium text-sm text-gray-800 mb-2">{user?.name}</p>
                <button
                  onClick={() => {
                    googleLogout();
                    localStorage.clear();
                    setUser(null);
                  }}
                  className="text-red-500 text-sm hover:underline cursor-pointer"
                >
                  Logout
                </button>
              </PopoverContent>
            </Popover>
          </div>
        ) : (
          <Button onClick={() => setOpenDialog(true)} className="rounded-full px-6">
            Sign In
          </Button>
        )}
      </div>
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold mb-2">Sign In</DialogTitle>
            <DialogDescription>
              <img src="/travellogo.svg" alt="App Logo" className="mx-auto mb-5 h-16" />
              <p className="mb-4 text-gray-600">Sign in securely using Google</p>
              {error && <p className="text-red-500 mb-2 text-sm">{error}</p>}
              <Button
                onClick={login}
                disabled={loading}
                className="w-full mt-2 flex gap-3 justify-center items-center bg-black text-white hover:bg-gray-900"
              >
                <FcGoogle className="h-6 w-6" />
                {loading ? "Signing in..." : "Sign In with Google"}
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Header;
