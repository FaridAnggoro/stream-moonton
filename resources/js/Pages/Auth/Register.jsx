// import useEffect
import React, { useEffect } from 'react';

// import Input Label
import InputLabel from '@/Components/InputLabel';

// import TextInput
import TextInput from '@/Components/TextInput';

// import primary button
import PrimaryButton from '@/Components/PrimaryButton';

// import InputError
import InputError from '@/Components/InputError';

// import Head Link useForm
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {

    // Melakukan Request
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const onHandleChange = (event) => {
        setData(event.target.name, event.target.value);
    };

    const submit = (e) => {
        e.preventDefault();

        // console.log(data);
        post(route('register'));
    };

    return (
        <>
            <Head title='Sign Up'/>
            <div className="mx-auto max-w-screen min-h-screen bg-black text-white md:px-10 px-3">
                <div className="fixed top-[-50px] hidden lg:block">
                    <img src="/images/signup-image.png"
                        className="hidden laptopLg:block laptopLg:max-w-[450px] laptopXl:max-w-[640px]" alt=""/>
                </div>
                <div className="py-24 flex laptopLg:ml-[680px] laptopXl:ml-[870px]">
                    <div>
                        <img src="/images/moonton-white.svg" alt=""/>
                        <div className="my-[70px]">
                            <div className="font-semibold text-[26px] mb-3">
                                Sign Up
                            </div>
                            <p className="text-base text-[#767676] leading-7">
                                Explore our new movies and get <br/>
                                the better insight for your life
                            </p>
                        </div>
                        <form className="w-[370px]" onSubmit={submit}>
                            <div className="flex flex-col gap-6">
                                <div>
                                    <InputLabel
                                        forInput="name"
                                        value="Full Name"
                                    />
                                
                                    <TextInput
                                        type='text'
                                        name='name'
                                        value={data.name}
                                        placeholder='Your fullname...'
                                        isFocused={true}
                                        handleChange={onHandleChange}
                                        required
                                    />

                                    <InputError message={errors.name} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel
                                        forInput="email"
                                        value="Email Address"
                                    />

                                    <TextInput
                                        type='email'
                                        name='email'
                                        value={data.email}
                                        placeholder='Your Email Address'
                                        handleChange={onHandleChange}
                                        required
                                    />

                                    <InputError message={errors.email} className="mt-2" />
                                </div>
                                
                                <div>

                                    <InputLabel
                                        forInput="password"
                                        value="Password"
                                    />

                                    <TextInput
                                        type='password'
                                        name='password'
                                        placeholder='Your Password'
                                        value={data.password}
                                        handleChange={onHandleChange}
                                        required
                                    />

                                    <InputError message={errors.password} className="mt-2" />
                                    
                                </div>

                                <div>

                                    <InputLabel
                                        forInput="password_confirmation"
                                        value="Confirm Password"
                                    />

                                    <TextInput
                                        type='password'
                                        name='password_confirmation'
                                        placeholder='Your Password'
                                        value={data.password_confirmation}
                                        handleChange={onHandleChange}
                                        required
                                    />

                                    <InputError message={errors.password_confirmation} className="mt-2" />
                                    
                                </div>

                            </div>

                            <div className="grid space-y-[14px] mt-[30px]">
                                
                                {/* Start Before Component */}
                                
                                {/* <a href="/" className="rounded-2xl bg-alerange py-[13px] text-center">
                                    <span className="text-base font-semibold">
                                        Sign Up
                                    </span>
                                </a> */}

                                {/* End Before Componen */}

                                {/* Start After Component */}
                                    <PrimaryButton type="submit" processing={processing}>
                                        <span className="text-base font-semibold">
                                            Sign Up
                                        </span>
                                    </PrimaryButton>
                                {/* End After Component */}
                                
                                {/* Start Before Component */}
                                
                                {/* <a href="sign_in.html" className="rounded-2xl border border-white py-[13px] text-center">
                                    <span className="text-base text-white">
                                        Sign In to My Account
                                    </span>
                                </a> */}

                                {/* End Before Componen */}

                                {/* Start After Component */}
                                <Link href={route('login')}>
                                    <PrimaryButton variant='light-outline'>
                                        <span className="text-base text-white">
                                            Sign In to My Account
                                        </span>
                                    </PrimaryButton>
                                </Link>
                                {/* End After Component */}

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}