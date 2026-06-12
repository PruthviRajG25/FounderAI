import { createClient } from '@supabase/supabase-js';
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
export const supabase = createClient(supabaseUrl, supabaseKey);
export async function createStartup(userId, data) {
    const { data: startup, error } = await supabase
        .from('startups')
        .insert({
        user_id: userId,
        ...data,
        created_at: new Date(),
    })
        .select();
    if (error)
        throw error;
    return startup;
}
export async function getStartups(userId) {
    const { data, error } = await supabase
        .from('startups')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
    if (error)
        throw error;
    return data;
}
export async function updateStartup(startupId, data) {
    const { data: startup, error } = await supabase
        .from('startups')
        .update(data)
        .eq('id', startupId)
        .select();
    if (error)
        throw error;
    return startup;
}
