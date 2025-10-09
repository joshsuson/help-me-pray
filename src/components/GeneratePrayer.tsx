'use client'

import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";
import {useActionState, useState} from "react";
import {getResponse} from "@/actions";
import {Spinner} from "@/components/ui/spinner";
import {Card} from "@/components/ui/card";
import {ToggleGroup, ToggleGroupItem} from "@/components/ui/toggle-group";

const denominations = ['Catholic', 'Anglican', 'Baptist', 'Luthern', 'Methodist', 'Presbyterian', 'Pentecostal']
const church_fathers = ['Origen', 'St. Ignatius of Antioch', 'St. Benedict of Nursia', 'John Calvin', 'Martin Luther', 'Johnathan Edwards']

const GeneratePrayer = () => {
    const [state, action, isPending] = useActionState(getResponse, null)
    const [inspiration, setInspiration] = useState<'denomination' | 'churchFather'>('denomination')
    const [prayerLength, setPrayerLength] = useState<'short' | 'long'>('short')

    return (
        <section>
            <div className="mt-12 max-w-2xl mx-auto">
                <form action={action} className="pt-4">
                    <Card className="px-2">
                        <h2 className="mx-auto text-2xl lg:text-4xl mb-4">Generate Your Prayer</h2>
                        <input type="hidden" name="inspiration" value={inspiration}/>
                        <ToggleGroup className="mx-auto w-full max-w-md" type="single" variant="outline"
                                     value={inspiration}
                                     onValueChange={(value: 'denomination' | 'churchFather') => setInspiration(value)}>
                            <ToggleGroupItem value="denomination" id="d"
                                             className="font-bold uppercase flex items-center py-4 px-3 flex-1 text-sm"><span
                                className="text-xl mr-1">⛪</span> Denomination</ToggleGroupItem>
                            <ToggleGroupItem value="churchFather" id="cf"
                                             className="font-bold uppercase flex items-center py-4 px-3 flex-1 text-sm"><span
                                className="text-xl mr-1">🤴</span>Church
                                Fathers</ToggleGroupItem>
                        </ToggleGroup>
                        <div className="my-2 flex justify-center">
                            {inspiration === 'denomination' && (
                                <Select name="denomination" required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a Denomination"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {denominations.map((denomination) => (
                                            <SelectItem key={denomination}
                                                        value={denomination}>{denomination}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                            {inspiration === 'churchFather' && (
                                <Select name="churchFather" required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a Church Father"/>
                                    </SelectTrigger>
                                    <SelectContent>
                                        {church_fathers.map((father) => (
                                            <SelectItem key={father} value={father}>{father}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                        </div>
                        <input type="hidden" name="prayerLength" value={prayerLength}/>
                        <ToggleGroup type="single" value={prayerLength} variant="outline" className="mx-auto"
                                     onValueChange={(value: 'short' | 'long') => setPrayerLength(value)}>
                            <ToggleGroupItem value="short" className="font-bold uppercase p-4">Short</ToggleGroupItem>
                            <ToggleGroupItem value="long" className="font-bold uppercase p-4">Long</ToggleGroupItem>
                        </ToggleGroup>
                    </Card>
                    <Input type="text" name="prayerRequest" placeholder="Enter what you would like to pray for"
                           className="my-6 py-8" required/>
                    <Button size="lg" type="submit"
                            className="block mx-auto flex gap-2 items-center text-lg py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg">Generate <span
                        className="text-2xl">✏️</span></Button>
                </form>
            </div>
            <Card className="mt-12 max-w-4xl mx-auto px-6">
                {!isPending && !state && (
                    <div>
                        <h2 className="text-2xl lg:text-4xl mx-auto text-center mb-6">Use the form above to generate a
                            prayer</h2>
                        <p className="mb-4 uppercase text-lg">Follow these steps:</p>
                        <ol>
                            <li className="flex items-center mb-4 font-bold"><span className="pr-2 text-2xl">1️⃣</span>Choose
                                the
                                inspiration for your prayer
                            </li>
                            <li className="flex items-center mb-4 font-bold"><span className="pr-2 text-2xl">2️⃣</span>Choose
                                the length of your prayer
                            </li>
                            <li className="flex items-center mb-4 font-bold"><span className="pr-2 text-2xl">3️⃣</span>Type
                                what you would like to pray for. (It
                                could be a request i.e. my kid is sick or a
                                topic i.e. anxiety)
                            </li>
                            <li className="flex items-center font-bold"><span className="pr-2 text-2xl">4️⃣</span>Click
                                Generate
                            </li>
                        </ol>
                    </div>
                )}
                {isPending && (
                    <div>
                        <h2 className="text-2xl lg:text-4xl mx-auto text-center mb-6">Generating Prayer...</h2>
                        <Spinner className="size-12 text-zinc-900 mx-auto"/>
                    </div>
                )}
                {!isPending && state?.error && (
                    <div>
                        <h2 className="text-2xl lg:text-4xl mx-auto text-center mb-6 text-red-500">Error</h2>
                        <p className="text-red-500 text-center">{state.error}</p>
                    </div>
                )}
                {!isPending && state?.prayer && (
                    <div>
                        <h2 className="text-2xl lg:text-4xl mx-auto text-center mb-6">Your Generated Prayer</h2>
                        <p className="whitespace-pre-line">{state.prayer}</p>
                    </div>
                )}
            </Card>
        </section>
    );
};


export default GeneratePrayer;
