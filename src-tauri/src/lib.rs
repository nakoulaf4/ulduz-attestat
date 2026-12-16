pub mod network;
pub mod ota;
pub mod scoring;
pub mod storage;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default();

    #[cfg(mobile)]
    let builder = builder.plugin(tauri_plugin_haptics::init());

    builder
        .invoke_handler(tauri::generate_handler![
            scoring::score_exam_dim,
            scoring::score_block_exam_dim,
            storage::load_progress,
            storage::save_progress,
            storage::export_progress_file,
            storage::app_info,
            network::check_github_update,
            network::ai_chat_completion,
            network::ai_list_models,
            ota::get_ota_status,
            ota::install_ota_update,
            ota::confirm_ota_boot,
            ota::clear_ota_update,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Ulduz Tauri application");
}
